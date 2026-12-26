"use client";

import { useState } from "react";
import { vehicles } from "../shared/freight";
import { defaultTruckIndex, serviceIndex } from "../shared/services";
import type { Receipt, Route } from "../shared/types";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Modal } from "./components/Modal";
import type { Nav } from "./content/site";
import { Article, Blog } from "./features/Blog";
import { BookingForm } from "./features/BookingForm";
import { Calculator } from "./features/Calculator";
import { Confirmation } from "./features/Confirmation";
import { ContactForm } from "./features/ContactForm";
import { TrackingForm, TrackingStatus } from "./features/Tracking";
import { useMotion } from "./hooks/useMotion";
import { About } from "./sections/About";
import { HeavyCargo } from "./sections/HeavyCargo";
import { Hero } from "./sections/Hero";
import { HowItWorks } from "./sections/HowItWorks";
import { Services, ServiceDetails } from "./sections/Services";
import type { Channel, Plan } from "./types";

type DialogName =
  | "calculator"
  | "freight"
  | "contact"
  | "enquiry"
  | "blog"
  | "tracking"
  | "track"
  | "thanks"
  | "article"
  | "service"
  | "booking";

const initialPlan: Plan = { weight: "1", count: "1", vehicle: 0, distance: "" };

export default function Home() {
  const [dialog, setDialog] = useState<DialogName | null>(null);
  const [previous, setPrevious] = useState<DialogName | null>(null);
  const [paused, setPaused] = useState(false);
  const [reference, setReference] = useState("");
  const [route, setRoute] = useState<Route>({ from: "", to: "" });
  const [plan, setPlan] = useState(initialPlan);
  const [service, setService] = useState(0);
  const [article, setArticle] = useState(0);
  const [preferred, setPreferred] = useState<Channel>("Phone");
  const [receipt, setReceipt] = useState<Receipt | null>(null);
  useMotion(paused);

  function changeRoute(value: Route) {
    setRoute(value);
    setPlan((current) => ({ ...current, distance: "" }));
  }

  function contact(channel: Channel) {
    setPreferred(channel);
    setDialog("contact");
  }

  function navigate(id: Nav) {
    if (id === "contact") return contact("Phone");
    if (id === "home" || id === "about" || id === "services") {
      document.getElementById(id)?.scrollIntoView({ block: "start" });
      return;
    }
    if (id === "enquiry") setPreferred("Email");
    setDialog(id);
  }

  function openService(index: number) {
    setService(index);
    setDialog("service");
  }

  function quote(index: number, selection: Plan) {
    setPrevious(dialog);
    setService(index);
    setPlan(selection);
    setDialog("booking");
  }

  function submitted(result: Receipt) {
    setReceipt(result);
    setReference(result.reference);
    setDialog("thanks");
  }

  function check(reference: string) {
    setReference(reference);
    setDialog("track");
  }

  const estimate = () => setDialog("calculator");

  // The order of the sections below is the order visitors see on the homepage.
  return (
    <div className={"site" + (paused ? " paused" : "")}>
      <Header onNavigate={navigate} />
      <main>
        <Hero
          route={route}
          changeRoute={changeRoute}
          estimate={estimate}
          paused={paused}
          pause={setPaused}
        />
        <Services onOpen={openService} onQuote={estimate} />
        <About compare={() => navigate("freight")} />
        <HeavyCargo estimate={estimate} openDetails={() => openService(serviceIndex("heavy"))} />
        <HowItWorks estimate={estimate} />
      </main>
      <Footer navigate={navigate} contact={contact} />

      {dialog && (
        <Modal key={dialog} close={() => setDialog(null)}>
          {dialog === "tracking" && (
            <TrackingForm reference={reference} onChange={setReference} check={check} />
          )}
          {dialog === "track" && (
            <TrackingStatus
              id={reference}
              back={() => {
                setReference("");
                setDialog("tracking");
              }}
            />
          )}
          {dialog === "blog" && (
            <Blog
              openArticle={(index) => {
                setArticle(index);
                setDialog("article");
              }}
            />
          )}
          {dialog === "article" && (
            <Article index={article} estimate={estimate} back={() => setDialog("blog")} />
          )}
          {(dialog === "calculator" || dialog === "freight") && (
            <Calculator
              compare={dialog === "freight"}
              route={route}
              change={changeRoute}
              plan={plan}
              update={setPlan}
              choose={(selection) =>
                quote(serviceIndex(vehicles[selection.vehicle].defaultService), selection)
              }
              switchTab={() => setDialog(dialog === "freight" ? "calculator" : "freight")}
            />
          )}
          {dialog === "service" && (
            <ServiceDetails
              service={service}
              onQuote={() =>
                quote(service, {
                  ...plan,
                  vehicle: defaultTruckIndex(service),
                  count: "1",
                  weight: "1",
                })
              }
            />
          )}
          {dialog === "booking" && (
            <BookingForm
              plan={plan}
              route={route}
              service={service}
              onSuccess={submitted}
              goBack={() => setDialog(previous)}
            />
          )}
          {(dialog === "enquiry" || dialog === "contact") && (
            <ContactForm
              kind={dialog === "enquiry" ? "Enquiry" : "Contact"}
              channel={preferred}
              success={submitted}
            />
          )}
          {dialog === "thanks" && receipt && (
            <Confirmation receipt={receipt} track={() => check(receipt.reference)} />
          )}
        </Modal>
      )}
    </div>
  );
}
