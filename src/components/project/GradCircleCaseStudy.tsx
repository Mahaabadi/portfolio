"use client";

// Native, accessible case-study markup. Only the product demo is embedded.
// The original image files are deliberately used so the artifact viewer preserves detail.
/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef } from "react";
import styles from "./GradCircleCaseStudy.module.css";

export function GradCircleCaseStudy() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    function element<T extends HTMLElement>(id: string): T {
      const node = root!.querySelector<T>("#" + id);
      if (!node) throw new Error("Missing GradCircle element: " + id);
      return node;
    }

    const abort = new AbortController();
    const { signal } = abort;
    const chapters = Array.from(root.querySelectorAll<HTMLDetailsElement>("details"));
    const frame = element<HTMLIFrameElement>("demo-frame");
    const fullFrame = element<HTMLIFrameElement>("full-frame");
    const screen = element<HTMLElement>("screen");
    const demoDialog = element<HTMLDialogElement>("demo-dialog");
    const imageDialog = element<HTMLDialogElement>("image-dialog");
    const mobile = window.matchMedia("(max-width:620px)");
    let current: "discover" | "onboarding" = "discover";
    let lastFocus: HTMLElement | null = null;
    let timer: ReturnType<typeof setTimeout> | undefined;

    const demoURL = (key: typeof current) =>
      key === "discover"
        ? "/gradcircle/GradCircle-Discover.dc.html"
        : "/gradcircle/GradCircle-Desktop.dc.html";

    function load(target: HTMLIFrameElement, key: typeof current) {
      target.classList.remove(styles.ready);
      target.src = demoURL(key);
    }

    function loadLaptop() {
      clearTimeout(timer);
      if (mobile.matches) {
        frame.removeAttribute("src");
        frame.classList.remove(styles.ready);
        return;
      }
      load(frame, current);
      element("demo-help").textContent = "Loading interactive prototype…";
      timer = setTimeout(() => {
        if (!frame.classList.contains(styles.ready)) {
          element("demo-help").textContent = "Prototype loading unavailable? Try Expand prototype.";
        }
      }, 6500);
    }

    function choose(key: typeof current) {
      current = key;
      element("discover").setAttribute("aria-pressed", String(key === "discover"));
      element("onboarding").setAttribute("aria-pressed", String(key === "onboarding"));
      loadLaptop();
      if (demoDialog.open) load(fullFrame, key);
    }

    const fit = () => screen.style.setProperty("--scale", String(screen.clientWidth / 1440));
    const observer = typeof ResizeObserver !== "undefined" ? new ResizeObserver(fit) : null;
    observer?.observe(screen);
    window.addEventListener("resize", fit, { signal });
    mobile.addEventListener("change", loadLaptop, { signal });
    fit();

    window.addEventListener("message", (event) => {
      if (
        event.source === frame.contentWindow &&
        event.data?.type === "__dc_booted" &&
        event.data.mounted
      ) {
        frame.classList.add(styles.ready);
        element("demo-help").textContent = "Explore inside the laptop or expand to full size.";
      }
    }, { signal });

    element("discover").addEventListener("click", () => choose("discover"), { signal });
    element("onboarding").addEventListener("click", () => choose("onboarding"), { signal });
    element("dialog-discover").addEventListener("click", () => choose("discover"), { signal });
    element("dialog-onboarding").addEventListener("click", () => choose("onboarding"), { signal });
    element("open-demo").addEventListener("click", () => {
      lastFocus = document.activeElement as HTMLElement;
      demoDialog.showModal();
      load(fullFrame, current);
    }, { signal });

    element("expand-all").addEventListener("click", () => {
      chapters.forEach(chapter => { chapter.open = true; });
    }, { signal });
    element("collapse-all").addEventListener("click", () => {
      chapters.forEach(chapter => { chapter.open = false; });
    }, { signal });

    function reveal(hash: string) {
      const target = document.getElementById(hash.slice(1));
      if (target && root!.contains(target) && target instanceof HTMLDetailsElement) target.open = true;
      return target && root!.contains(target) ? target : null;
    }

    root.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach(link => {
      link.addEventListener("click", () => {
        const target = reveal(link.hash);
        if (!target) return;
        const focusTarget = target instanceof HTMLDetailsElement
          ? target.querySelector("summary")
          : target;
        if (!focusTarget) return;
        if (focusTarget.tagName !== "SUMMARY") focusTarget.setAttribute("tabindex", "-1");
        requestAnimationFrame(() => focusTarget.focus({ preventScroll: true }));
      }, { signal });
    });
    window.addEventListener("hashchange", () => reveal(location.hash), { signal });
    reveal(location.hash);

    root.querySelectorAll<HTMLButtonElement>("[data-title]").forEach(button => {
      button.addEventListener("click", () => {
        const image = button.querySelector("img");
        if (!image) return;
        lastFocus = button;
        const enlarged = element<HTMLImageElement>("large-image");
        enlarged.src = image.src;
        enlarged.alt = image.alt;
        element("image-title").textContent = button.dataset.title ?? "Research artifact";
        imageDialog.showModal();
      }, { signal });
    });

    root.querySelectorAll<HTMLButtonElement>("[data-close]").forEach(button => {
      button.addEventListener("click", () => {
        const id = button.dataset.close;
        if (id) element<HTMLDialogElement>(id).close();
      }, { signal });
    });

    for (const dialog of [imageDialog, demoDialog]) {
      dialog.addEventListener("click", event => {
        if (event.target === dialog) dialog.close();
      }, { signal });
      dialog.addEventListener("close", () => {
        if (dialog === demoDialog) fullFrame.removeAttribute("src");
        lastFocus?.focus();
        lastFocus = null;
      }, { signal });
    }

    loadLaptop();
    return () => {
      abort.abort();
      observer?.disconnect();
      clearTimeout(timer);
      frame.removeAttribute("src");
      fullFrame.removeAttribute("src");
    };
  }, []);

  return (
    <article id="gradcircle-top" className={styles["caseStudy"]} ref={rootRef}>
      <section className={styles["intro"]} aria-labelledby="project-title">
        <div>
          <p className={styles["eyebrow"]}>University of Washington · HCDE 518 · Fall 2026</p>
          <h1 className={styles["project-title"]} id="project-title">GradCircle.</h1>
          <p className={styles["headline"]}>Helping graduate students find campus communities they can actually participate in.</p>
        </div>
        <p className={styles["intro-note"]}><strong>From research to interactive prototype</strong> A team project exploring how UW graduate students discover, evaluate, and connect with student organizations.</p>
      </section>
      <dl className={styles["meta"]}>
        <div>
          <dt>Role</dt>
          <dd>UX research &amp; interaction design</dd>
        </div>
        <div>
          <dt>My contribution</dt>
          <dd>Observation protocol, two direct sessions, usability observation, synthesis &amp; team design decisions.<br /><strong className={styles["tool-credit"]}>Built the interactive high-fidelity prototype in Claude Design.</strong></dd>
        </div>
        <div>
          <dt>Team · Context</dt>
          <dd>4-person team (myself and 3 other UX designers)<br /><b>Academic concept prototype</b></dd>
        </div>
      </dl>
      <section className={styles["laptop-section"]} id="prototype" aria-label="Explore GradCircle">
        <div className={styles["demo-stage"]}>
          <div className={styles["demo-top"]}>
            <span className={styles["demo-label"]}>Interactive prototype</span>
            <div className={styles["demo-controls"]}>
              <button className={styles["control"]} type="button" id="discover" aria-pressed="true">Discover</button>
              <button className={styles["control"]} type="button" id="onboarding" aria-pressed="false">Try onboarding</button>
              <button className={[styles["control"], styles["primary"]].join(" ")} type="button" id="open-demo">Expand prototype ↗</button>
            </div>
          </div>
          <div className={styles["device"]}>
            <div className={styles["lid"]}>
              <span className={styles["camera"]} aria-hidden="true"></span>
              <div className={styles["screen"]} id="screen">
                <img src="/gradcircle/visuals/prototype-dashboard.webp" alt="GradCircle Discover dashboard showing graduate-focused events" width={2048} height={1089} />
                <iframe id="demo-frame" title="GradCircle interactive desktop prototype" sandbox="allow-scripts"></iframe>
              </div>
            </div>
            <div className={styles["base"]} aria-hidden="true"></div>
          </div>
          <div className={styles["demo-foot"]}>
            <span>Original tested concept · simulated events and clubs · no live registrations</span>
            <span id="demo-help" role="status">Explore inside the laptop or expand to full size.</span>
            <span className={styles["mobile-note"]}>On smaller screens, expand for an interactive experience.</span>
          </div>
        </div>
        <div className={styles["feature-notes"]}>
          <div>
            <b>Discover relevant clubs</b>
            <p>Personalized by interests and availability.</p>
          </div>
          <div>
            <b>Know what is active</b>
            <p>Check current activity and participation details.</p>
          </div>
          <div>
            <b>Plan the next step</b>
            <p>Find events and save them to a calendar.</p>
          </div>
        </div>
      </section>
      <aside className={styles["thesis"]}>
        <div>
          <p className={styles["eyebrow"]}>The research insight</p>
          <h2>Finding a club is one thing.<br />Knowing it is still active is another.</h2>
        </div>
        <p>Students expressed interest in campus organizations, yet qualitative research revealed that a listing alone did not establish whether a club was active or whether an opportunity was still relevant. Students looked beyond HuskyLink for confirmation. GradCircle addresses that uncertainty.</p>
      </aside>
      <section aria-labelledby="story-title">
        <div className={styles["story-heading"]}>
          <div>
            <p className={styles["story-kicker"]}>Outcome-first case study</p>
            <h2 id="story-title" tabIndex={-1}>Behind the design</h2>
            <p>Five chapters in reverse chronological order, from evaluation back to the original question. Open any chapter to explore the evidence.</p>
          </div>
          <div className={styles["story-actions"]}>
            <button className={styles["text-button"]} id="expand-all">Expand all</button>
            <button className={styles["text-button"]} id="collapse-all">Collapse all</button>
          </div>
        </div>
        <div className={styles["story"]}>
          <details className={styles["chapter"]} id="evaluation">
            <summary><span className={styles["index"]}>01</span><div className={styles["summary-text"]}>
  <span className={styles["tag"]}>Usability testing &amp; reflection</span>
  <h3>Designing for confidence, not just completion.</h3>
  <p>What the tests revealed, how we proposed improving the experience, and what I would validate next.</p>
</div><span className={styles["indicator"]} aria-hidden="true">+</span></summary>
            <div className={styles["chapter-inner"]}>
              <p className={styles["lead"]}>A successful task is not necessarily a confident one.</p>
              <p>We evaluated the prototype through scenario-based tasks: finding clubs and events, registering, and managing participation. I documented usability observations independently and with a teammate. Uncertainty around schedule selection, confirmations, and messaging revealed where feedback and language needed to be clearer.</p>
              <h4>Personalization should accommodate real schedules</h4>
              <p>Rigid availability choices and ambiguous interest categories could limit discovery before it even begins. We proposed flexible schedule options, clearer selections, and more explicit interest categories.</p>
              <figure className={styles["figure"]}>
                <button className={styles["zoomable"]} type="button" data-title="Onboarding iteration" aria-label="Enlarge Onboarding iteration"><img loading="lazy" src="/gradcircle/visuals/02-onboarding-iteration.webp" alt="Tested and proposed revised onboarding screens" width={1600} height={830} /><span className={styles["zoom-hint"]} aria-hidden="true">View full size ↗</span></button>
                <figcaption>Tested onboarding and proposed revision · A4.2, Figure 1 · Revision not retested.</figcaption>
              </figure>
              <h4>Make the outcome of an action visible</h4>
              <p>One participant completed the tasks independently but still questioned how calendar entries would be organized and where confirmation would appear. Our proposed changes made the saved event visible, confirmed registration, and clarified where a reply would arrive.</p>
              <figure className={styles["figure"]}>
                <button className={styles["zoomable"]} type="button" data-title="Calendar and messaging feedback" aria-label="Enlarge Calendar and messaging feedback"><img loading="lazy" src="/gradcircle/visuals/03-action-confidence.webp" alt="Proposed calendar confirmation and officer messaging feedback" width={1600} height={935} /><span className={styles["zoom-hint"]} aria-hidden="true">View full size ↗</span></button>
                <figcaption>Proposed confirmation and messaging revisions · A4.2, Figures 3 and 5 · Not retested.</figcaption>
              </figure>
              <div className={styles["callout"]}>
                <b>My reflection</b>
                <p>These observations reminded me to evaluate understanding and confidence, not just whether a participant reaches the expected screen. I would retest the proposed changes with new participants, including students with different schedules and accessibility needs.</p>
              </div>
              <div className={styles["limits"]}>
                <h4>What I would do next</h4>
                <p>Test whether students can identify a relevant, active organization, locate accurate participation details, and explain what happened after registering. Work with officers and administrators to understand how information would stay current; evaluate keyboard access, labels, focus order and feedback.</p>
                <p><strong>Scope:</strong> The proposed revisions were not retested. GradCircle remains a concept, not a launched service.</p>
              </div>
              <div className={styles["chapter-nav"]}>
                <a href="#story-title">↑ Back to chapter list</a>
                <a className={styles["next-chapter"]} href="#decisions">Next: Ideation &amp; prioritization →</a>
              </div>
            </div>
          </details>
          <details className={styles["chapter"]} id="decisions">
            <summary><span className={styles["index"]}>02</span><div className={styles["summary-text"]}>
  <span className={styles["tag"]}>Ideation &amp; prioritization</span>
  <h3>Choosing what to build, and what to leave out.</h3>
  <p>Original team artifacts show how we moved from many possibilities to three product priorities.</p>
</div><span className={styles["indicator"]} aria-hidden="true">+</span></summary>
            <div className={styles["chapter-inner"]}>
              <p className={styles["lead"]}>Research opened up several possible directions. We needed to make a focused decision, not build all of them.</p>
              <p>Our team used timed individual ideation, grouped related ideas, and voted on the priorities. We selected current organization information, a reliable calendar, and personalized search and discovery. Together, they supported the journey from finding an opportunity to taking the next step.</p>
              <figure className={styles["figure"]}>
                <button className={styles["zoomable"]} type="button" data-title="Team voting board" aria-label="Enlarge Team voting board"><img loading="lazy" src="/gradcircle/visuals/04-collaborative-prioritization.webp" alt="Original FigJam voting board showing three selected themes" width={1600} height={1075} /><span className={styles["zoom-hint"]} aria-hidden="true">View full size ↗</span></button>
                <figcaption>Original team ideation and voting board excerpts · A3 · Author labels anonymized.</figcaption>
              </figure>
              <h4>An alternative direction: reconnecting with an inactive club</h4>
              <p>An early storyboard explored how a graduate student might revive a previously active organization. It exposed a deeper issue: community participation also depends on people maintaining and sustaining groups. We prioritized discovery and first steps rather than designing a complete club-restart workflow in the initial concept.</p>
              <figure className={styles["figure"]}>
                <button className={styles["zoomable"]} type="button" data-title="Early storyboard" aria-label="Enlarge Early storyboard"><img loading="lazy" src="/gradcircle/visuals/05-reconnection-storyboard.webp" alt="Original hand-drawn storyboard exploring reconnecting with an inactive club" width={1600} height={1430} /><span className={styles["zoom-hint"]} aria-hidden="true">View full size ↗</span></button>
                <figcaption>Original team storyboard · A3, Figure 3 · Exploratory direction, not delivered functionality.</figcaption>
              </figure>
              <div className={styles["chapter-nav"]}>
                <a href="#story-title">↑ Back to chapter list</a>
                <a className={styles["next-chapter"]} href="#synthesis">Next: Research synthesis →</a>
              </div>
            </div>
          </details>
          <details className={styles["chapter"]} id="synthesis">
            <summary><span className={styles["index"]}>03</span><div className={styles["summary-text"]}>
  <span className={styles["tag"]}>Research synthesis</span>
  <h3>From observed behavior to design requirements.</h3>
  <p>How the evidence informed activity indicators, consolidated details, and participation information.</p>
</div><span className={styles["indicator"]} aria-hidden="true">+</span></summary>
            <div className={styles["chapter-inner"]}>
              <p className={styles["lead"]}>The requirement needed a reason to exist. The interface needed to respond to a real problem.</p>
              <p>We distinguished what participants did from what we interpreted their behavior to mean. Checking recent activity on another platform pointed to a need for visible activity indicators. Cross-checking several resources suggested consolidated, current information. Uncertainty around recurring meetings supported clearer schedules and expectations.</p>
              <figure className={styles["figure"]}>
                <button className={styles["zoomable"]} type="button" data-title="Evidence to requirements" aria-label="Enlarge Evidence to requirements"><img loading="lazy" src="/gradcircle/visuals/08-evidence-to-requirements.webp" alt="Selected observations, interpretations and their associated design requirements" width={1600} height={965} /><span className={styles["zoom-hint"]} aria-hidden="true">View full size ↗</span></button>
                <figcaption>Selected research-derived requirements · A2.2 · Wording condensed for portfolio.</figcaption>
              </figure>
              <div className={styles["callout"]}>
                <b>Research-to-design connection</b>
                <p>These were hypotheses about practical access and trust, not proof that our design would increase participation. The next round of research would test those hypotheses.</p>
              </div>
              <div className={styles["chapter-nav"]}>
                <a href="#story-title">↑ Back to chapter list</a>
                <a className={styles["next-chapter"]} href="#research">Next: Discovery research →</a>
              </div>
            </div>
          </details>
          <details className={styles["chapter"]} id="research">
            <summary><span className={styles["index"]}>04</span><div className={styles["summary-text"]}>
  <span className={styles["tag"]}>Discovery research</span>
  <h3>Welcome did not mean easy to participate.</h3>
  <p>Interviews, survey context and direct observation exposed the difference between belonging and reliable access.</p>
</div><span className={styles["indicator"]} aria-hidden="true">+</span></summary>
            <div className={styles["chapter-inner"]}>
              <p className={styles["lead"]}>Feeling welcome in a community is different from knowing how to join it.</p>
              <p>Our survey suggested that many graduate students felt welcome. But the qualitative research showed a separate problem: organization information was fragmented, and students could not always establish whether a club remained active, when it next met, or how to participate. They sought additional information on familiar platforms.</p>
              <div className={styles["findings"]}>
                <div className={styles["finding"]}>
                  <b>Observed path · Verify recent activity</b>
                  <div className={styles["journey"]}>
                    <span className={styles["step"]}>HuskyLink</span>
                    <span className={styles["arrow"]}>→</span>
                    <span className={styles["step"]}>Instagram</span>
                  </div>
                  <p>A participant checked social media to determine what an organization actually did and assess activity.</p>
                </div>
                <div className={styles["finding"]}>
                  <b>Observed path · Verify meeting details</b>
                  <div className={styles["journey"]}>
                    <span className={styles["step"]}>HuskyLink</span>
                    <span className={styles["arrow"]}>→</span>
                    <span className={styles["step"]}>Google / club site</span>
                  </div>
                  <p>Another participant located a meeting announcement but remained uncertain about its currency and recurrence.</p>
                </div>
                <div className={[styles["finding"], styles["contrast"]].join(" ")}>
                  <b>The wider information ecosystem</b>
                  <p>LinkedIn also appeared in usability feedback as a trusted source for connections. It is another signal that students turn to familiar platforms to establish confidence, not a claim that every participant used it to verify club activity.</p>
                </div>
              </div>
              <h4>My research contribution: observing behavior</h4>
              <p>I authored the HuskyLink observation protocol and conducted two 15-minute direct observation sessions. I asked graduate students to discover organizations, evaluate opportunities and identify a possible next step without intervening in their tasks. Debriefs helped clarify the decisions they made.</p>
              <figure className={styles["figure"]}>
                <button className={styles["zoomable"]} type="button" data-title="Observed search journeys" aria-label="Enlarge Observed search journeys"><img loading="lazy" src="/gradcircle/visuals/07-observation-paths.webp" alt="Two anonymized navigation paths using HuskyLink, Instagram, and Google" width={1600} height={1000} /><span className={styles["zoom-hint"]} aria-hidden="true">View full size ↗</span></button>
                <figcaption>Anonymized paths condensed from my observation protocol and field notes · A2.2, Appendix D.</figcaption>
              </figure>
              <h4>The survey added context, not the entire answer</h4>
              <p>Students also reported limited time, undergraduate-oriented opportunities, and difficulty finding information. These findings and the interviews helped the team distinguish practical barriers from social belonging. The survey was exploratory and concentrated among master's and first-year students, so it should not be generalized to all UW graduate students.</p>
              <div className={styles["callout"]}>
                <b>What mattered for the design</b>
                <p>The problem was not simply finding more organizations. It was finding enough reliable, current information to decide whether an opportunity was relevant and worth acting on.</p>
              </div>
              <div className={styles["chapter-nav"]}>
                <a href="#story-title">↑ Back to chapter list</a>
                <a className={styles["next-chapter"]} href="#origin">Next: Problem framing →</a>
              </div>
            </div>
          </details>
          <details className={styles["chapter"]} id="origin">
            <summary><span className={styles["index"]}>05</span><div className={styles["summary-text"]}>
  <span className={styles["tag"]}>Problem framing</span>
  <h3>Where it all began.</h3>
  <p>One broad idea, refined through research into a focused design question.</p>
</div><span className={styles["indicator"]} aria-hidden="true">+</span></summary>
            <div className={styles["chapter-inner"]}>
              <p>The project began with a broad question about how UW students discover and connect with campus communities. Secondary research, critique, interviews, observations and survey findings helped us narrow the focus to graduate students and the challenges involved in taking the first step.</p>
              <div className={styles["callout"]}>
                <p className={styles["eyebrow"]}>Reframed design question</p>
                <p><b>How might we help UW graduate students discover, evaluate, and meaningfully engage with campus communities?</b></p>
              </div>
              <p>Before the screens, requirements and research questions, the project started with a single word:</p>
              <div className={styles["closing-word"]}>Collaboration.</div>
              <div className={styles["chapter-nav"]}>
                <a href="#story-title">↑ Back to chapter list</a>
                <a className={styles["next-chapter"]} href="#prototype">Return to prototype ↑</a>
              </div>
            </div>
          </details>
        </div>
      </section>
      <div className={styles["end"]}>
        <a href="#gradcircle-top">Back to top ↑</a>
      </div>
      <dialog id="image-dialog" className={styles["image-dialog"]} aria-label="Enlarged research artifact">
        <div className={styles["dialog-head"]}>
          <strong id="image-title">Research artifact</strong>
          <button className={styles["close"]} data-close="image-dialog">Close ×</button>
        </div>
        <img id="large-image" alt="" />
      </dialog>
      <dialog id="demo-dialog" className={styles["full-demo"]} aria-label="Interactive GradCircle prototype">
        <div className={styles["dialog-head"]}>
          <strong>GradCircle · interactive prototype</strong>
          <div className={styles["demo-controls"]}>
            <button className={styles["control"]} id="dialog-discover">Discover</button>
            <button className={styles["control"]} id="dialog-onboarding">Try onboarding</button>
            <button className={styles["close"]} data-close="demo-dialog">Close ×</button>
          </div>
        </div>
        <div className={styles["fullscreen-scroll"]}>
          <iframe id="full-frame" title="GradCircle expanded prototype" sandbox="allow-scripts"></iframe>
        </div>
      </dialog>
    </article>
  );
}

