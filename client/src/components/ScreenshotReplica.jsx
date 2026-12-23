import React from "react";
import "./ScreenshotReplica.css";

/* OLD FOOD CARDS */

const meals = [
  {
    image: "https://images.unsplash.com/photo-1547592180-85f173990554?w=700",
    name: "Coconut Dal Soup",
    description: "Freshly prepared nutritious meal",
  },
  {
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=700",
    name: "Herb Vegetable Bowl",
    description: "Healthy food from partner kitchens",
  },
  {
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=700",
    name: "Seasonal Fresh Salad",
    description: "Fresh ingredients, delicious taste",
  },
  {
    image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?w=700",
    name: "Artisan Platter",
    description: "Quality meals rescued every day",
  },
];

/* USER MODULES */

const modules = [
  {
    icon: "♟",
    badge: "USER",
    title: "User Module",
    subtitle: "For seamless engagement",
    description:
      "Registration, login and allergy profile setup. Search and discover available meals. Safe and convenient meal reservation. View order history and profile status.",
  },
  {
    icon: "▣",
    badge: "VENDOR",
    title: "Vendor Module",
    subtitle: "For food suppliers",
    description:
      "Manage business details and menus. Upload, update and manage meals. Track availability and food status. Manage and respond to customer orders.",
  },
  {
    icon: "⚙",
    badge: "ADMIN",
    title: "Admin Module",
    subtitle: "For platform operations",
    description:
      "Centralized control over platform activities. Manage users and vendor accounts. Monitor all food listings and activities. Verify and manage platform resources.",
  },
];

/* IMPACT STATISTICS */

const stats = [
  {
    label: "FOOD SAVED",
    value: "12,480 kg",
    description: "Surplus food preserved",
    icon: "♧",
  },
  {
    label: "MEALS SHARED",
    value: "934,320",
    description: "Meals shared with communities",
    icon: "◉",
  },
  {
    label: "PARTNER KITCHENS",
    value: "48",
    description: "Trusted kitchens on the platform",
    icon: "▣",
  },
  {
    label: "WASTE REDUCTION",
    value: "68.4%",
    description: "Estimated reduction in food waste",
    icon: "⌁",
  },
];

/* MAIN COMPONENT */

function ScreenshotReplica() {
  return (
    <main className="replica-page">

      {/* OLD FOOD RESCUE SECTION */}

      <section className="replica-features">
        <div className="replica-heading">
          <h2>
            Two breakthroughs
            <br />
            that set Platewell apart
          </h2>
        </div>

        <div className="replica-feature">
          <div className="replica-image-wrap">
            <img
              src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1000"
              alt="Fresh bowl of healthy food"
            />
            <div className="replica-image-caption">
              Fresh meals from trusted kitchens
            </div>
          </div>

          <div className="replica-feature-content">
            <span className="replica-label">FOOD RESCUE</span>

            <h3>
              Surplus hotel food
              <br />
              at reduced prices
            </h3>

            <p>
              Discover quality surplus meals from trusted food partners.
              Enjoy delicious food at reduced prices while helping prevent
              perfectly good food from going to waste.
            </p>

            <div className="replica-benefits">
              <div>✓ &nbsp; Discover affordable surplus meals</div>
              <div>✓ &nbsp; Find fresh food from nearby kitchens</div>
              <div>✓ &nbsp; Help reduce unnecessary food waste</div>
            </div>
          </div>
        </div>

        <div className="replica-feature replica-feature-reverse">
          <div className="replica-feature-content">
            <span className="replica-label">FOOD PROTECTION</span>

            <h3>
              Ingredient-level protection
              <br />
              before checkout
            </h3>

            <p>
              Make informed food choices with ingredient information
              available before checkout. Find meals that suit your
              preferences and enjoy food with confidence.
            </p>

            <div className="replica-benefits">
              <div>✓ &nbsp; Check ingredients before ordering</div>
              <div>✓ &nbsp; Make informed food choices</div>
              <div>✓ &nbsp; Choose meals with confidence</div>
            </div>
          </div>

          <div className="replica-image-wrap replica-second-image">
            <img
              src="https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=1000"
              alt="Healthy meal with vegetables"
            />
            <div className="replica-image-caption">
              Know your food. Choose with confidence.
            </div>
          </div>
        </div>
      </section>

      {/* OLD FOOD CARDS */}

      <section className="replica-meals">
        <div className="replica-meals-heading">
          <h2>
            Real meals rescued
            <br />
            from partner kitchens
          </h2>

          <a href="#meals">VIEW ALL MEALS ↗</a>
        </div>

        <div className="replica-meal-grid" id="meals">
          {meals.map((meal, index) => (
            <article className="replica-meal-card" key={index}>
              <div className="replica-meal-image">
                <img src={meal.image} alt={meal.name} />
              </div>

              <div className="replica-meal-info">
                <span>FRESH FROM OUR PARTNERS</span>
                <h3>{meal.name}</h3>
                <p>{meal.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* USER MODULES */}

      <section className="replica-modules">
        <div className="replica-container">
          <div className="replica-heading">
            <span className="replica-eyebrow">USER MODULES</span>
            <h2>
              Three dedicated
              <br />
              modules working in sync
            </h2>
          </div>

          <div className="replica-module-grid">
            {modules.map((module, index) => (
              <article className="replica-module-card" key={index}>
                <div className="replica-module-top">
                  <span className="replica-module-icon">
                    {module.icon}
                  </span>

                  <span className="replica-module-badge">
                    {module.badge}
                  </span>
                </div>

                <h3>{module.title}</h3>

                <p className="replica-module-subtitle">
                  {module.subtitle}
                </p>

                <div className="replica-module-line" />

                <p className="replica-module-description">
                  {module.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* REAL TIME FEATURES */}

      <section className="replica-live-section">
        <div className="replica-container">
          <div className="replica-live-heading">
            <div>
              <span className="replica-eyebrow">SMART PLATFORM</span>
              <h2>Built for real-time speed and safety</h2>
            </div>

            <div className="replica-filter-buttons">
              <button className="active">For Users</button>
              <button>For Vendors</button>
              <button>For Admins</button>
            </div>
          </div>

          <div className="replica-live-grid">
            <article className="replica-live-food-card">
              <div className="replica-live-image">
                <img
                  src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1000"
                  alt="Fresh healthy food bowl"
                />
              </div>

              <div className="replica-live-food-content">
                <span className="replica-eyebrow">
                  SMART RECOMMENDATION
                </span>

                <h3>
                  Personalized surplus picks with live countdowns
                </h3>

                <p>
                  Discover available meals from nearby partner kitchens.
                  Find quality surplus food and reserve your favourite
                  meals before availability runs out.
                </p>

                <div className="replica-live-food-bottom">
                  <span>Simple. Smart. Savings.</span>
                  <span>24/7 LIVE</span>
                </div>
              </div>
            </article>

            <div className="replica-live-side">
              <article className="replica-live-feature-card">
                <span className="replica-live-icon">◷</span>

                <div>
                  <h3>Live Availability Timers</h3>
                  <p>
                    Stay updated with real-time meal availability
                    and reservation countdowns.
                  </p>
                </div>
              </article>

              <article className="replica-live-feature-card">
                <span className="replica-live-icon">♧</span>

                <div>
                  <h3>Automated Allergy Screening</h3>
                  <p>
                    Identify ingredient information and make
                    informed food choices before ordering.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* IMPACT STATISTICS */}

      <section className="replica-impact-section">
        <div className="replica-container">
          <div className="replica-impact-heading">
            <div>
              <span className="replica-eyebrow">MEASURABLE RESULTS</span>
              <h2>Measured results across partner kitchens</h2>
            </div>

            <span className="replica-impact-note">
              OUR PLATFORM IMPACT
            </span>
          </div>

          <div className="replica-stat-grid">
            {stats.map((stat, index) => (
              <article className="replica-stat-card" key={index}>
                <div className="replica-stat-top">
                  <span>{stat.label}</span>
                  <span>{stat.icon}</span>
                </div>

                <h3>{stat.value}</h3>
                <p>{stat.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}

      <section className="replica-cta-section">
        <div className="replica-container">
          <div className="replica-cta">
            <div>
              <span className="replica-eyebrow">GET STARTED</span>

              <h2>
                Ready to Make Food
                <br />
                Management Smarter?
              </h2>

              <p>
                Connect with our platform, discover smarter food
                solutions, and help build a more sustainable future.
              </p>
            </div>

            <a href="#contact">
              Explore More <span>→</span>
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}

      <footer className="replica-footer" id="contact">
        <div className="replica-container">
          <div className="replica-footer-grid">
            <div className="replica-footer-brand">
              <h3>
                <span>FS</span> FoodSphere
              </h3>

              <p>
                Making food accessible, connecting communities
                and reducing unnecessary food waste.
              </p>
            </div>

            <div className="replica-footer-column">
              <h4>ABOUT</h4>
              <a href="#contact">About Us</a>
              <a href="#contact">Our Mission</a>
              <a href="#contact">Contact</a>
            </div>

            <div className="replica-footer-column">
              <h4>FEATURES</h4>
              <a href="#contact">Food Rescue Program</a>
              <a href="#contact">Allergy Safety</a>
              <a href="#contact">Live Availability</a>
            </div>

            <div className="replica-footer-column">
              <h4>CONTACT</h4>
              <a href="mailto:support@foodsphere.com">
                support@foodsphere.com
              </a>
              <a href="#contact">Help and Support</a>
              <a href="#contact">Get in Touch ↗</a>
            </div>
          </div>

          <div className="replica-footer-bottom">
            <span>© 2026 FoodSphere. All rights reserved.</span>
            <span>Built for a smarter food future.</span>
          </div>
        </div>
      </footer>

    </main>
  );
}

export default ScreenshotReplica;