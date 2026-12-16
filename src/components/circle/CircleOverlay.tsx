import { SPOKES } from "@/lib/homeCircle";

/**
 * The one circle graphic for the whole page.
 *
 * Rendered once, into a fixed full-viewport overlay that sits behind the
 * scrolling content. Every homepage timeline re-transforms these same nodes —
 * there is deliberately no per-section copy of any of this.
 *
 * Class names mirror the reference site's exactly so circle.css and the
 * timelines' selectors line up, and so page-audit can diff like for like.
 */
export default function CircleOverlay() {
  return (
    // `section` is required alongside `rotator_section`: it supplies
    // `display:flex; flex-direction:column; justify-content:center`, which is what
    // vertically centres the ring pair in the viewport. The two plain wrapper
    // divs are the reference's too — the flex centring applies to the outer one,
    // so removing them shifts both rings down by ~241px at 900px tall.
    <section className="section rotator_section">
      <div>
        <div>
      {/* corner lines that close into an X */}
      <div className="init_lines_container">
        <div className="border_square left">
          <div className="border_square_line_1 glitch" />
          <div className="border_square_line_2 glitch" />
          <div className="circle_orbit_element border_square_orbit_el_left circle_center" />
        </div>
        <div className="border_square right">
          <div className="border_square_line_1 glitch" />
          <div className="border_square_line_2 glitch" />
          <div className="circle_orbit_element border_square_orbit_el_right circle_center" />
        </div>
      </div>

      <div className="circle-section-container">
        {/* ring #2 — starts 110vw above ring #1 and converges onto it */}
        <div className="init-circle-section">
          <div className="circle_orbit_container">
            <div className="circle_orbit_element" />
          </div>
          <div className="init-circle-section-inner glitch" />
        </div>

        {/* ring #1 — the persistent one */}
        <div className="circle-section">
          <div className="circle_orbit_container">
            <div className="circle_orbit_element" />
          </div>
          <div className="center_circle" />

          {/* reveal masks, in paint order */}
          <div className="circle_mask" />
          <div className="circle_mask_light" />
          <div className="rect_mask" />
          <div className="circle_mask_red" />

          <div className="circle-list-container">
            {SPOKES.map((spoke, i) => (
              <div
                key={i}
                className="circle-list-el-container"
                {...(spoke.connectBox !== undefined
                  ? { "connect-box": String(spoke.connectBox) }
                  : {})}
              >
                <div className={`slice-line-divider${spoke.lineClass ? ` ${spoke.lineClass}` : ""}`}>
                  {spoke.content && (
                    <div className="slice-line-divider-id">
                      <div className="line_corner_dot" />
                      <div className="text-weight-medium slice-line-number">
                        {spoke.content.number}
                      </div>
                    </div>
                  )}
                  <div className="slice-line-divider-inner glitch" />
                </div>

                {spoke.content && (
                  <div className="circle-list-el-content">
                    <h2 className="circle-list-el-h2">
                      <span className="spokegroup">{spoke.content.group}</span>
                      {spoke.content.title}
                    </h2>
                    <p className="text-[1rem] leading-[1.2] text-[var(--e4-text-secondary-light)] max-w-[12.5rem]">
                      {spoke.content.body}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="circumference glitch" />
        </div>
      </div>

          <div className="circle-background" />
        </div>
      </div>
    </section>
  );
}
