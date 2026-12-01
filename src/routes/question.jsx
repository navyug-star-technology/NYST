import { useState } from "react";
import { ArrowRight, CircleHelp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { apiRequest } from "@/lib/api";
import { useSiteCopy } from "@/hooks/use-site-content";

function QuestionPage() {
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const title = useSiteCopy("question.title", "What would you like to know?");
  const description = useSiteCopy(
    "question.description",
    "Send our team a question about our services, products, or project process.",
  );

  async function submit(event) {
    event.preventDefault();
    setError("");
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form).entries());
    form.reset();
    setSubmitted(true);
    void apiRequest("/submissions", {
        method: "POST",
        body: JSON.stringify({ ...values, kind: "question", source: "/question" }),
      }).catch((requestError) => console.error("Question submission failed after the form was dismissed:", requestError));
  }

  return (
    <main className="site-shell">
      <SiteHeader />
      <div className="inner-page marketing-subpage contact-page question-page">
        <section className="contact-layout">
          <div className="contact-intro">
            <p className="eyebrow">
              <CircleHelp aria-hidden="true" /> Ask our team
            </p>
            <h1>{title}</h1>
            <p>{description}</p>
            <p className="contact-team-note">
              Our team will review your question and respond within 24 hours.
            </p>
          </div>
          <>
            {submitted ? <div className="lead-form-confirmation" role="status"><h3>Thanks! Your question is on its way.</h3><p>You can continue browsing. Our team will respond within 24 hours.</p></div> : <form className="lead-form" onSubmit={submit}>
              <div className="form-row">
                <label>
                  Name
                  <input name="name" autoComplete="name" maxLength="120" required />
                </label>
                <label>
                  Email
                  <input name="email" type="email" autoComplete="email" maxLength="254" required />
                </label>
              </div>
              <label>
                Topic
                <input
                  name="topic"
                  maxLength="160"
                  placeholder="What is your question about?"
                  required
                />
              </label>
              <label>
                Your question
                <textarea
                  name="question"
                  rows="6"
                  maxLength="5000"
                  required
                  placeholder="Write your question here."
                />
              </label>
              <Button type="submit" size="lg">
                Send question <ArrowRight aria-hidden="true" />
              </Button>
              <p role={error ? "alert" : "status"}>
                {error ||
                  "Your details are handled securely and used only by our team to respond to you."}
              </p>
            </form>}
          </>
        </section>
      </div>
      <SiteFooter />
    </main>
  );
}

export default QuestionPage;
