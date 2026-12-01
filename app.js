/**
 * Beyond The Label — Visual Beverage Discovery, Auth & Allergy Exclusion Shield
 * Architecture:
 *   1. Data Access Layer (DrinkRepository, AccountRepository)
 *   2. Domain / Application Layer (NutritionDomain, AccountDomain, I18nDomain)
 *   3. Presentation Layer (BeyondTheLabelUI)
 */

(() => {
  "use strict";

  /* ========================================================================
     1. DATA ACCESS LAYER
     Structured so a future REST API (e.g., fetch('/api/v1/drinks')) can
     replace local static/localStorage persistence without modifying Domain/UI.
     ======================================================================== */

  const ALLERGENS = Object.freeze([
    { id: "milk", label: "Milk / Dairy" },
    { id: "soy", label: "Soy" },
    { id: "tree-nuts", label: "Tree Nuts" },
    { id: "peanuts", label: "Peanuts" },
    { id: "gluten", label: "Gluten / Wheat" },
    { id: "sesame", label: "Sesame" },
    { id: "sulfites", label: "Sulfites" },
  ]);

  const FOOD_PREFERENCES = Object.freeze([
    "Vegan",
    "Vegetarian",
    "Gluten-Free",
    "High Protein",
    "Whole Foods",
    "Low Carb",
    "Nut-Free",
  ]);

  const DRINK_PREFERENCES = Object.freeze([
    "Sparkling Tonics",
    "Plant Lattes",
    "Protein & Smoothies",
    "Kombucha & Probiotics",
    "Functional Hydration",
    "Zero / Low Sugar",
    "Caffeine-Free",
  ]);

  const AVATAR_COLORS = Object.freeze([
    "#E0356B",
    "#0F766E",
    "#4338CA",
    "#B45309",
    "#334155",
  ]);

  const DRINK_CATALOG = Object.freeze([
    {
      id: "yuzu-ginger-tonic",
      name: "Yuzu & Ginger Sparkling Tonic",
      brand: "Solstice Botanicals",
      category: "Sparkling Tonics",
      servingSize: "330 ml can",
      containerType: "can",
      palette: { body: "#FFE3EC", band: "#FF5D8F", cap: "#D0D5DD", labelInk: "#101828" },
      description:
        "Crisp cold-pressed Japanese yuzu juice layered with macerated ginger root and light agave nectar.",
      dietaryTags: ["Vegan", "Gluten-Free", "Caffeine-Free"],
      nutrition: {
        calories: 35,
        sugarG: 7,
        addedSugarG: 5,
        proteinG: 0,
        fiberG: 0,
        sodiumMg: 15,
        carbsG: 9,
      },
      ingredients: [
        {
          name: "Carbonated Filtered Water",
          role: "Base",
          explanation: "Purified sparkling water providing effervescence.",
          allergens: [],
        },
        {
          name: "Cold-Pressed Yuzu Juice",
          role: "Flavor",
          explanation: "Aromatic East Asian citrus juice rich in vitamin C.",
          allergens: [],
        },
        {
          name: "Organic Blue Agave Syrup",
          role: "Sweetener",
          explanation: "Plant-derived liquid sweetener; contributes 5g added sugar.",
          allergens: [],
        },
        {
          name: "Ginger Root Extract",
          role: "Botanical",
          explanation: "Concentrated spicy ginger rhizome infusion.",
          allergens: [],
        },
        {
          name: "Ascorbic Acid",
          role: "Antioxidant",
          explanation: "Vitamin C used naturally to protect fresh citrus flavor.",
          allergens: [],
        },
      ],
      containsAllergens: [],
      mayContainAllergens: [],
      allergenStatus: "verified",
      dataSource: "Solstice Botanicals Manufacturer Spec Sheet v2.4",
      verifiedDate: "2026-09-18",
    },
    {
      id: "oat-ceremonial-matcha",
      name: "Oat Milk Ceremonial Matcha Latte",
      brand: "Koto Pantry",
      category: "Plant Lattes",
      servingSize: "250 ml bottle",
      containerType: "bottle",
      palette: { body: "#E4F3E5", band: "#2E7D4F", cap: "#1F2937", labelInk: "#101828" },
      description:
        "First-harvest Uji matcha whisked into creamy hydrolyzed oat milk with a hint of vanilla bean.",
      dietaryTags: ["Dairy-Free", "Plant-Based", "Caffeinated"],
      nutrition: {
        calories: 110,
        sugarG: 8,
        addedSugarG: 4,
        proteinG: 3,
        fiberG: 2,
        sodiumMg: 95,
        carbsG: 18,
      },
      ingredients: [
        {
          name: "Oat Base (Water, Whole Oats)",
          role: "Base",
          explanation: "Enzymatically broken-down oats; processed on shared grain lines.",
          allergens: [],
        },
        {
          name: "Uji Ceremonial Matcha",
          role: "Active / Flavor",
          explanation: "Shade-grown stone-milled green tea leaves (~55mg natural caffeine).",
          allergens: [],
        },
        {
          name: "Organic Cane Sugar",
          role: "Sweetener",
          explanation: "Unrefined cane sugar balancing natural matcha bitterness.",
          allergens: [],
        },
        {
          name: "Sunflower Lecithin",
          role: "Emulsifier",
          explanation: "Soy-free plant emulsifier preventing tea sediment separation.",
          allergens: [],
        },
        {
          name: "Sea Salt",
          role: "Seasoning",
          explanation: "Trace mineral salt to round out flavor.",
          allergens: [],
        },
      ],
      containsAllergens: [],
      mayContainAllergens: ["gluten", "tree-nuts"],
      allergenStatus: "verified",
      dataSource: "Koto Pantry QA Lot Declaration #KP-884",
      verifiedDate: "2026-10-04",
    },
    {
      id: "berry-almond-protein",
      name: "Berry & Almond Whey Smoothie",
      brand: "Verve Nutrition",
      category: "Protein & Smoothies",
      servingSize: "350 ml bottle",
      containerType: "bottle",
      palette: { body: "#F3E8F6", band: "#8E3B78", cap: "#4A2545", labelInk: "#101828" },
      description:
        "High-protein cold-filtered whey and roasted almond blend finished with wild blueberry and raspberry puree.",
      dietaryTags: ["High Protein", "No Artificial Sweeteners"],
      nutrition: {
        calories: 210,
        sugarG: 9,
        addedSugarG: 2,
        proteinG: 20,
        fiberG: 4,
        sodiumMg: 165,
        carbsG: 19,
      },
      ingredients: [
        {
          name: "Filtered Skim Milk & Whey Concentrate",
          role: "Protein Base",
          explanation: "Dairy milk protein isolate providing fast-absorbing amino acids.",
          allergens: ["milk"],
        },
        {
          name: "Roasted Almond Butter",
          role: "Texture & Fat",
          explanation: "Finely milled tree-nut butter for creamy body.",
          allergens: ["tree-nuts"],
        },
        {
          name: "Blueberry & Raspberry Puree",
          role: "Fruit",
          explanation: "Whole crushed berries contributing natural sugars and anthocyanins.",
          allergens: [],
        },
        {
          name: "Soy Lecithin",
          role: "Emulsifier",
          explanation: "Helps whey powder dissolve smoothly without clumping.",
          allergens: ["soy"],
        },
        {
          name: "Chicory Root Fiber",
          role: "Prebiotic Fiber",
          explanation: "Soluble plant fiber supporting smooth texture.",
          allergens: [],
        },
      ],
      containsAllergens: ["milk", "tree-nuts", "soy"],
      mayContainAllergens: ["peanuts"],
      allergenStatus: "verified",
      dataSource: "Verve Nutrition Certified Label Database",
      verifiedDate: "2026-10-12",
    },
    {
      id: "hibiscus-mint-kombucha",
      name: "Hibiscus & Garden Mint Kombucha",
      brand: "Flora Ferments",
      category: "Kombucha & Probiotics",
      servingSize: "355 ml can",
      containerType: "can",
      palette: { body: "#FFD6E3", band: "#C81E5A", cap: "#D0D5DD", labelInk: "#101828" },
      description:
        "Raw small-batch fermented tea steeped with dried hibiscus petals, crushed spearmint, and live cultures.",
      dietaryTags: ["Raw", "Probiotic", "Low Sugar"],
      nutrition: {
        calories: 30,
        sugarG: 4,
        addedSugarG: null,
        proteinG: 0,
        fiberG: null,
        sodiumMg: 10,
        carbsG: 6,
      },
      ingredients: [
        {
          name: "Brewed Green & Black Tea",
          role: "Ferment Base",
          explanation: "Tea infusion fermented with symbiotic cultures (SCOBY).",
          allergens: [],
        },
        {
          name: "Hibiscus Flower Infusion",
          role: "Botanical",
          explanation: "Tart crimson petals giving natural ruby color and antioxidants.",
          allergens: [],
        },
        {
          name: "Fresh Spearmint Extract",
          role: "Flavor",
          explanation: "Steam-distilled mint leaf essence.",
          allergens: [],
        },
        {
          name: "Live Probiotic Cultures",
          role: "Culture",
          explanation: "Bacillus coagulans & active fermentation flora.",
          allergens: [],
        },
        {
          name: "Naturally Occurring Sulfites",
          role: "Fermentation Byproduct",
          explanation: "Trace sulfites formed naturally during botanical fermentation (>10 ppm).",
          allergens: ["sulfites"],
        },
      ],
      containsAllergens: ["sulfites"],
      mayContainAllergens: [],
      allergenStatus: "verified",
      dataSource: "Flora Ferments Lab Assay Report",
      verifiedDate: "2026-08-29",
    },
    {
      id: "black-sesame-soy-latte",
      name: "Toasted Black Sesame Soy Latte",
      brand: "Nori & Grain",
      category: "Plant Lattes",
      servingSize: "240 ml carton",
      containerType: "carton",
      palette: { body: "#E5E7EB", band: "#374151", cap: "#111827", labelInk: "#101828" },
      description:
        "Stone-ground roasted black sesame paste blended into silky non-GMO soy milk with roasted barley aroma.",
      dietaryTags: ["Vegan", "Dairy-Free"],
      nutrition: {
        calories: 145,
        sugarG: 6,
        addedSugarG: 4,
        proteinG: 7,
        fiberG: 2,
        sodiumMg: 115,
        carbsG: 14,
      },
      ingredients: [
        {
          name: "Organic Soy Milk (Water, Soybeans)",
          role: "Base",
          explanation: "Whole-bean soy base providing 7g plant protein.",
          allergens: ["soy"],
        },
        {
          name: "Toasted Black Sesame Paste",
          role: "Flavor & Fat",
          explanation: "Ground black sesame seeds imparting nutty roasted depth.",
          allergens: ["sesame"],
        },
        {
          name: "Roasted Barley Malt Extract",
          role: "Sweetener & Malt",
          explanation: "Grain-derived malt syrup containing gluten.",
          allergens: ["gluten"],
        },
        {
          name: "Gellan Gum",
          role: "Stabilizer",
          explanation: "Fermentation-derived gum keeping sesame suspended evenly.",
          allergens: [],
        },
      ],
      containsAllergens: ["soy", "sesame", "gluten"],
      mayContainAllergens: ["peanuts", "tree-nuts"],
      allergenStatus: "verified",
      dataSource: "Nori & Grain Packaging Spec #NG-19",
      verifiedDate: "2026-09-30",
    },
    {
      id: "blood-orange-electrolyte",
      name: "Blood Orange Sea Salt Hydration",
      brand: "Tidewell Labs",
      category: "Functional Hydration",
      servingSize: "473 ml bottle",
      containerType: "bottle",
      palette: { body: "#FFE6DE", band: "#E5484D", cap: "#1E293B", labelInk: "#101828" },
      description:
        "Zero-sugar electrolyte mineral drink balanced with Sicilian blood orange oil, magnesium, and potassium.",
      dietaryTags: ["Zero Sugar", "Keto-Friendly", "Vegan"],
      nutrition: {
        calories: 10,
        sugarG: 0,
        addedSugarG: 0,
        proteinG: 0,
        fiberG: 0,
        sodiumMg: 380,
        carbsG: 2,
      },
      ingredients: [
        {
          name: "Purified Water",
          role: "Base",
          explanation: "Reverse-osmosis filtered water.",
          allergens: [],
        },
        {
          name: "Citric Acid",
          role: "Acidity Regulator",
          explanation: "Organic fruit acid adding tartness and shelf stability.",
          allergens: [],
        },
        {
          name: "Sodium Citrate & Sea Salt",
          role: "Electrolyte",
          explanation: "Provides 380mg sodium for rapid fluid absorption.",
          allergens: [],
        },
        {
          name: "Rebaudioside M (Stevia Leaf)",
          role: "Zero-Calorie Sweetener",
          explanation: "Purified stevia extract with minimal bitter aftertaste.",
          allergens: [],
        },
        {
          name: "Blood Orange Natural Essence",
          role: "Flavor",
          explanation: "Steam-extracted citrus peel oils.",
          allergens: [],
        },
      ],
      containsAllergens: [],
      mayContainAllergens: [],
      allergenStatus: "verified",
      dataSource: "Tidewell Labs Nutrition Certificate",
      verifiedDate: "2026-10-19",
    },
    {
      id: "spiced-tamarind-fizz",
      name: "Spiced Tamarind & Chili Soda",
      brand: "Mercado Craft",
      category: "Sparkling Tonics",
      servingSize: "330 ml can",
      containerType: "can",
      palette: { body: "#FBEAD6", band: "#B45309", cap: "#D0D5DD", labelInk: "#101828" },
      description:
        "Small-batch street-market tamarind soda infused with ancho chili and toasted coriander.",
      dietaryTags: ["Small Batch", "Caffeine-Free"],
      nutrition: {
        calories: 95,
        sugarG: 21,
        addedSugarG: 19,
        proteinG: null,
        fiberG: null,
        sodiumMg: null,
        carbsG: 23,
      },
      ingredients: [
        {
          name: "Sparkling Water",
          role: "Base",
          explanation: "Carbonated spring water.",
          allergens: [],
        },
        {
          name: "Tamarind Pod Pulp",
          role: "Flavor",
          explanation: "Tangy tropical fruit paste simmered and strained.",
          allergens: [],
        },
        {
          name: "Evaporated Cane Sugar",
          role: "Sweetener",
          explanation: "Unbleached cane sweetener.",
          allergens: [],
        },
        {
          name: "Ancho Chili & Spice Blend",
          role: "Spice",
          explanation: "Proprietary ground spice infusion; facility cross-contact unconfirmed.",
          allergens: [],
        },
      ],
      containsAllergens: [],
      mayContainAllergens: [],
      allergenStatus: "unverified",
      dataSource: "Retailer Shelf Label Transcription (Supplier Audit Pending)",
      verifiedDate: "2026-07-11",
    },
    {
      id: "peanut-cacao-shake",
      name: "Roasted Peanut & Cacao Oat Shake",
      brand: "Trailhead Goods",
      category: "Protein & Smoothies",
      servingSize: "330 ml carton",
      containerType: "carton",
      palette: { body: "#EFE4DA", band: "#6B4423", cap: "#2D1E12", labelInk: "#101828" },
      description:
        "Velvety plant protein drink combining Valencia peanut flour, Dutch cacao, and cold-pressed oat cream.",
      dietaryTags: ["Plant-Based", "High Protein", "Dairy-Free"],
      nutrition: {
        calories: 230,
        sugarG: 6,
        addedSugarG: 3,
        proteinG: 18,
        fiberG: 5,
        sodiumMg: 190,
        carbsG: 20,
      },
      ingredients: [
        {
          name: "Oat & Pea Protein Blend",
          role: "Protein Base",
          explanation: "Plant protein blend supporting smooth dairy-free texture.",
          allergens: [],
        },
        {
          name: "Defatted Roasted Peanut Flour",
          role: "Protein & Flavor",
          explanation: "Concentrated peanut protein with rich roasted aroma.",
          allergens: ["peanuts"],
        },
        {
          name: "Dutch-Processed Cacao Powder",
          role: "Flavor",
          explanation: "Alkalized cocoa powder for deep chocolate notes.",
          allergens: [],
        },
        {
          name: "Tocopherols",
          role: "Antioxidant",
          explanation: "Vitamin E mixed tocopherols preserving healthy fats.",
          allergens: ["soy"],
        },
      ],
      containsAllergens: ["peanuts", "soy"],
      mayContainAllergens: ["tree-nuts", "sesame"],
      allergenStatus: "verified",
      dataSource: "Trailhead Goods Compliance Sheet",
      verifiedDate: "2026-10-08",
    },
    {
      id: "cold-brew-cascara-tea",
      name: "Cold-Brew Cascara & Meyer Lemon",
      brand: "Altura Roasters",
      category: "Kombucha & Tea",
      servingSize: "300 ml can",
      containerType: "can",
      palette: { body: "#FFF5DB", band: "#D97706", cap: "#D0D5DD", labelInk: "#101828" },
      description:
        "Sun-dried coffee cherry husk cold-steeped for 16 hours and brightened with Meyer lemon peel.",
      dietaryTags: ["Low Calorie", "Botanical Caffeine"],
      nutrition: {
        calories: 25,
        sugarG: 5,
        addedSugarG: 3,
        proteinG: 0,
        fiberG: 0,
        sodiumMg: 5,
        carbsG: 6,
      },
      ingredients: [
        {
          name: "Cold-Steeped Cascara Infusion",
          role: "Base",
          explanation: "Dried coffee fruit tea (~45mg natural caffeine per can).",
          allergens: [],
        },
        {
          name: "Meyer Lemon Juice",
          role: "Citrus",
          explanation: "Sweet-tart hybrid lemon juice.",
          allergens: [],
        },
        {
          name: "Wildflower Honey",
          role: "Sweetener",
          explanation: "Unfiltered floral honey; facility allergen testing unverified.",
          allergens: [],
        },
      ],
      containsAllergens: [],
      mayContainAllergens: [],
      allergenStatus: "unverified",
      dataSource: "Altura Roasters Seasonal Release Card (Allergen Audit Pending)",
      verifiedDate: "2026-08-03",
    },
  ]);

  const DrinkRepository = {
    getAllDrinks() {
      return DRINK_CATALOG.slice();
    },
    getDrinkById(id) {
      return DRINK_CATALOG.find((item) => item.id === id) || null;
    },
    getAllergens() {
      return ALLERGENS.slice();
    },
    getCategories() {
      const seen = new Set(["All"]);
      DRINK_CATALOG.forEach((drink) => seen.add(drink.category));
      return Array.from(seen);
    },
  };

  /* Account persistence backed by localStorage (replaceable with REST API) */
  const STORAGE_ACCOUNTS_KEY = "btl_accounts_v1";
  const STORAGE_SESSION_KEY = "btl_session_email_v1";

  function hashSecret(raw) {
    let h1 = 0xdeadbeef;
    let h2 = 0x41c6ce57;
    const str = String(raw);
    for (let i = 0; i < str.length; i += 1) {
      const ch = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
  }

  function createSeedAccount() {
    return {
      email: "sonakshi@beyondthelabel.app",
      passwordHash: hashSecret("Beyond2026!"),
      name: "Sonakshi Kaushik",
      dob: "1998-05-14",
      gender: "Female",
      allergies: ["milk", "peanuts"],
      foodPreferences: ["Vegetarian", "Whole Foods"],
      drinkPreferences: ["Sparkling Tonics", "Plant Lattes"],
      language: "en",
      country: "India",
      theme: "light",
      avatarPhoto: "",
      avatarColor: "#E0356B",
      createdAt: "2026-11-01",
    };
  }

  const AccountRepository = {
    _readAll() {
      try {
        const raw = window.localStorage.getItem(STORAGE_ACCOUNTS_KEY);
        if (!raw) {
          const seeded = [createSeedAccount()];
          this._writeAll(seeded);
          return seeded;
        }
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) && parsed.length > 0 ? parsed : [createSeedAccount()];
      } catch {
        return [createSeedAccount()];
      }
    },

    _writeAll(accounts) {
      try {
        window.localStorage.setItem(STORAGE_ACCOUNTS_KEY, JSON.stringify(accounts));
      } catch {
        // Ignore storage quota errors cleanly
      }
    },

    listAccounts() {
      return this._readAll();
    },

    findByEmail(email) {
      const normalized = String(email || "").trim().toLowerCase();
      return this._readAll().find((acc) => acc.email.toLowerCase() === normalized) || null;
    },

    createAccount(account) {
      const accounts = this._readAll();
      accounts.push(account);
      this._writeAll(accounts);
      return account;
    },

    updateAccount(previousEmail, updatedAccount) {
      const accounts = this._readAll();
      const targetNorm = String(previousEmail).trim().toLowerCase();
      const idx = accounts.findIndex((acc) => acc.email.toLowerCase() === targetNorm);
      if (idx === -1) return null;
      accounts[idx] = updatedAccount;
      this._writeAll(accounts);
      return updatedAccount;
    },

    getSessionEmail() {
      try {
        return window.localStorage.getItem(STORAGE_SESSION_KEY);
      } catch {
        return null;
      }
    },

    setSessionEmail(email) {
      try {
        if (email) {
          window.localStorage.setItem(STORAGE_SESSION_KEY, email.trim().toLowerCase());
        } else {
          window.localStorage.removeItem(STORAGE_SESSION_KEY);
        }
      } catch {
        // Ignore storage failures
      }
    },
  };

  /* ========================================================================
     2. DOMAIN / APPLICATION LAYER
     Pure business logic: nutrition formatting, allergy exclusion, age
     calculation, account validation, and lightweight localization.
     ======================================================================== */

  const NutritionDomain = {
    formatMetric(value, unit = "") {
      if (value === null || value === undefined || Number.isNaN(value)) {
        return { text: "Not available", isMissing: true };
      }
      return { text: `${value}${unit ? " " + unit : ""}`, isMissing: false };
    },

    getAllergenLabel(allergenId) {
      const found = ALLERGENS.find((a) => a.id === allergenId);
      return found ? found.label : allergenId;
    },

    evaluateSafety(drink, selectedAllergens) {
      const directMatches = selectedAllergens.filter((id) =>
        drink.containsAllergens.includes(id)
      );
      const traceMatches = selectedAllergens.filter((id) =>
        drink.mayContainAllergens.includes(id)
      );
      const isUnverified = drink.allergenStatus !== "verified";

      return {
        isExcluded: directMatches.length > 0,
        directMatches,
        traceMatches,
        isUnverified,
        isConfirmedSafe:
          !isUnverified && directMatches.length === 0 && traceMatches.length === 0,
      };
    },

    matchesSearch(drink, rawQuery) {
      const query = rawQuery.trim().toLowerCase();
      if (!query) return true;

      const haystack = [
        drink.name,
        drink.brand,
        drink.category,
        drink.description,
        ...drink.dietaryTags,
        ...drink.ingredients.map((ing) => `${ing.name} ${ing.role} ${ing.explanation}`),
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(query);
    },

    sortDrinks(drinks, sortBy) {
      const copy = drinks.slice();
      const numOrInfinity = (val) =>
        val === null || val === undefined || Number.isNaN(val) ? Infinity : val;
      const numOrNegInfinity = (val) =>
        val === null || val === undefined || Number.isNaN(val) ? -Infinity : val;

      switch (sortBy) {
        case "sugar-asc":
          return copy.sort(
            (a, b) => numOrInfinity(a.nutrition.sugarG) - numOrInfinity(b.nutrition.sugarG)
          );
        case "calories-asc":
          return copy.sort(
            (a, b) => numOrInfinity(a.nutrition.calories) - numOrInfinity(b.nutrition.calories)
          );
        case "protein-desc":
          return copy.sort(
            (a, b) =>
              numOrNegInfinity(b.nutrition.proteinG) - numOrNegInfinity(a.nutrition.proteinG)
          );
        case "featured":
        default:
          return copy;
      }
    },

    filterAndSortDrinks(drinks, state) {
      const filtered = drinks.filter((drink) => {
        if (state.activeCategory !== "All" && drink.category !== state.activeCategory) {
          return false;
        }
        if (!this.matchesSearch(drink, state.searchQuery)) {
          return false;
        }
        const safety = this.evaluateSafety(drink, state.selectedAllergens);
        if (safety.isExcluded) {
          return false;
        }
        if (state.hideUnverified && safety.isUnverified) {
          return false;
        }
        return true;
      });

      return this.sortDrinks(filtered, state.sortBy);
    },

    getComparisonLeaders(drinks) {
      if (drinks.length < 2) {
        return { minCaloriesId: null, minSugarId: null, maxProteinId: null };
      }

      const pickExtremum = (key, mode) => {
        const valid = drinks.filter(
          (d) => typeof d.nutrition[key] === "number" && !Number.isNaN(d.nutrition[key])
        );
        if (valid.length < 2) return null;
        valid.sort((a, b) =>
          mode === "min"
            ? a.nutrition[key] - b.nutrition[key]
            : b.nutrition[key] - a.nutrition[key]
        );
        if (valid[0].nutrition[key] === valid[valid.length - 1].nutrition[key]) return null;
        return valid[0].id;
      };

      return {
        minCaloriesId: pickExtremum("calories", "min"),
        minSugarId: pickExtremum("sugarG", "min"),
        maxProteinId: pickExtremum("proteinG", "max"),
      };
    },
  };

  const AccountDomain = {
    calculateAge(dobString) {
      if (!dobString) return null;
      const dob = new Date(dobString + "T00:00:00");
      if (Number.isNaN(dob.getTime())) return null;
      const today = new Date();
      let age = today.getFullYear() - dob.getFullYear();
      const monthDiff = today.getMonth() - dob.getMonth();
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
        age -= 1;
      }
      if (age < 0 || age > 120) return null;
      return age;
    },

    getInitials(name) {
      const parts = String(name || "U")
        .trim()
        .split(/\s+/)
        .filter(Boolean);
      if (parts.length === 0) return "U";
      if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    },

    evaluatePasswordStrength(password) {
      const value = String(password || "");
      const minLength = value.length >= 8;
      const hasLetter = /[A-Za-z]/.test(value);
      const hasNumber = /[0-9]/.test(value);
      const isAlphanumeric = hasLetter && hasNumber;
      const hasSpecial = /[^A-Za-z0-9\s]/.test(value);

      const rules = [
        { id: "minLength", label: "Minimum 8 characters", met: minLength },
        {
          id: "isAlphanumeric",
          label: "Alphanumeric (contains both letters & numbers)",
          met: isAlphanumeric,
        },
        {
          id: "hasSpecial",
          label: "Minimum 1 special character (e.g. !@#$%^&*)",
          met: hasSpecial,
        },
      ];

      const passedCount = rules.filter((r) => r.met).length;
      const isStrong = passedCount === rules.length;

      let strengthLabel = "Not entered";
      if (value.length > 0) {
        if (isStrong) strengthLabel = "Strong";
        else if (passedCount === 2) strengthLabel = "Fair";
        else strengthLabel = "Weak";
      }

      return {
        isStrong,
        passedCount,
        strengthLabel,
        rules,
      };
    },

    getPasswordError(password) {
      const analysis = this.evaluatePasswordStrength(password);
      if (analysis.isStrong) return null;
      const missing = analysis.rules.filter((r) => !r.met).map((r) => r.label.toLowerCase());
      return `Password is not strong enough. Required: ${missing.join("; ")}.`;
    },

    authenticate(email, password) {
      const normalized = String(email || "").trim().toLowerCase();
      if (!normalized || !password) {
        return { ok: false, error: "Please enter both your email ID and password." };
      }
      const existing = AccountRepository.findByEmail(normalized);
      if (!existing) {
        return {
          ok: false,
          error: "No familiar profile found for that email ID. Switch to Create Account to onboard.",
        };
      }
      if (existing.passwordHash !== hashSecret(password)) {
        return { ok: false, error: "Incorrect password for this profile." };
      }
      return { ok: true, account: existing };
    },

    registerAccount(payload) {
      const name = String(payload.name || "").trim();
      const email = String(payload.email || "").trim().toLowerCase();
      const password = String(payload.password || "");
      const age = this.calculateAge(payload.dob);

      if (!name) return { ok: false, error: "Please enter your full name." };
      if (!email || !email.includes("@")) {
        return { ok: false, error: "Please enter a valid email ID." };
      }
      if (AccountRepository.findByEmail(email)) {
        return {
          ok: false,
          error: "This email ID is already registered. Use Sign In to skip straight to your dashboard.",
        };
      }
      const passwordError = this.getPasswordError(password);
      if (passwordError) {
        return { ok: false, error: passwordError };
      }
      if (age === null) {
        return { ok: false, error: "Please enter a valid date of birth." };
      }
      if (!payload.gender) {
        return { ok: false, error: "Please select a gender option." };
      }

      const newAccount = {
        email,
        passwordHash: hashSecret(password),
        name,
        dob: payload.dob,
        gender: payload.gender,
        allergies: payload.allergies.slice(),
        foodPreferences: payload.foodPreferences.slice(),
        drinkPreferences: payload.drinkPreferences.slice(),
        language: payload.language || "en",
        country: payload.country || "United States",
        theme: "light",
        avatarPhoto: "",
        avatarColor: AVATAR_COLORS[0],
        createdAt: new Date().toISOString().slice(0, 10),
      };

      AccountRepository.createAccount(newAccount);
      return { ok: true, account: newAccount };
    },

    updateProfile(currentAccount, updates) {
      const name = String(updates.name || "").trim();
      const email = String(updates.email || "").trim().toLowerCase();
      const age = this.calculateAge(updates.dob);

      if (!name) return { ok: false, error: "Profile name cannot be empty." };
      if (!email || !email.includes("@")) {
        return { ok: false, error: "Please enter a valid email ID." };
      }
      if (email !== currentAccount.email.toLowerCase() && AccountRepository.findByEmail(email)) {
        return { ok: false, error: "Another profile already uses that email ID." };
      }
      if (age === null) {
        return { ok: false, error: "Please enter a valid date of birth." };
      }

      let passwordHash = currentAccount.passwordHash;
      if (updates.newPassword || updates.confirmPassword) {
        const passwordError = this.getPasswordError(updates.newPassword);
        if (passwordError) {
          return { ok: false, error: passwordError };
        }
        if (updates.newPassword !== updates.confirmPassword) {
          return { ok: false, error: "New passwords do not match." };
        }
        passwordHash = hashSecret(updates.newPassword);
      }

      const updated = {
        ...currentAccount,
        name,
        email,
        dob: updates.dob,
        passwordHash,
        allergies: updates.allergies.slice(),
        foodPreferences: updates.foodPreferences.slice(),
        drinkPreferences: updates.drinkPreferences.slice(),
        avatarPhoto: updates.avatarPhoto,
        avatarColor: updates.avatarColor || currentAccount.avatarColor,
      };

      AccountRepository.updateAccount(currentAccount.email, updated);
      AccountRepository.setSessionEmail(updated.email);
      return { ok: true, account: updated };
    },
  };

  const I18N = {
    en: {
      label: "English",
      nav_discover: "Discover",
      nav_shield: "Allergy Shield",
      nav_how: "How It Works",
      nav_standards: "Data Standards",
      menu_profile: "Profile Settings",
      menu_app: "App Settings",
      menu_logout: "Log Out",
      hero_title: "See inside every bottle before you sip.",
      hero_subtitle:
        "Dense chemical ingredient lists turned into clear visual breakdowns. Your personal allergen shield excludes triggers, surfaces trace warnings, and compares drinks side by side in seconds.",
      cta_explore: "Explore Drinks",
      shield_heading: "Allergy Exclusion Shield",
      catalog_heading: "Beverage Catalog",
    },
    es: {
      label: "Español",
      nav_discover: "Descubrir",
      nav_shield: "Escudo Alérgico",
      nav_how: "Cómo Funciona",
      nav_standards: "Estándares",
      menu_profile: "Ajustes de Perfil",
      menu_app: "Ajustes de App",
      menu_logout: "Cerrar Sesión",
      hero_title: "Descubre qué hay en cada botella.",
      hero_subtitle:
        "Listas complejas de ingredientes convertidas en desgloses visuales claros con alertas instantáneas de alérgenos.",
      cta_explore: "Explorar Bebidas",
      shield_heading: "Escudo de Exclusión de Alérgenos",
      catalog_heading: "Catálogo de Bebidas",
    },
    fr: {
      label: "Français",
      nav_discover: "Découvrir",
      nav_shield: "Bouclier Allergies",
      nav_how: "Fonctionnement",
      nav_standards: "Données",
      menu_profile: "Paramètres du Profil",
      menu_app: "Paramètres de l'App",
      menu_logout: "Se Déconnecter",
      hero_title: "Lisez chaque bouteille avant de boire.",
      hero_subtitle:
        "Des listes d'ingrédients complexes transformées en aperçus visuels clairs avec filtrage intelligent des allergènes.",
      cta_explore: "Explorer les Boissons",
      shield_heading: "Bouclier d'Exclusion des Allergènes",
      catalog_heading: "Catalogue de Boissons",
    },
    de: {
      label: "Deutsch",
      nav_discover: "Entdecken",
      nav_shield: "Allergieschutz",
      nav_how: "So funktioniert's",
      nav_standards: "Datenstandards",
      menu_profile: "Profileinstellungen",
      menu_app: "App-Einstellungen",
      menu_logout: "Abmelden",
      hero_title: "Jede Flasche auf einen Blick verstehen.",
      hero_subtitle:
        "Komplexe Zutatenlisten als klare visuelle Übersicht mit sofortigem Allergen-Ausschluss und Spurenwarnungen.",
      cta_explore: "Getränke Entdecken",
      shield_heading: "Allergie-Ausschlussschutz",
      catalog_heading: "Getränkekatalog",
    },
    hi: {
      label: "हिन्दी",
      nav_discover: "खोजें",
      nav_shield: "एलर्जी शील्ड",
      nav_how: "यह कैसे काम करता है",
      nav_standards: "डेटा मानक",
      menu_profile: "प्रोफ़ाइल सेटिंग्स",
      menu_app: "ऐप सेटिंग्स",
      menu_logout: "लॉग आउट",
      hero_title: "हर बोतल के भीतर की सामग्री को तुरंत समझें।",
      hero_subtitle:
        "जटिल रासायनिक सामग्री सूची को स्पष्ट विज़ुअल जानकारी और स्मार्ट एलर्जी फ़िल्टरिंग में बदलें।",
      cta_explore: "पेय देखें",
      shield_heading: "एलर्जी बहिष्करण शील्ड",
      catalog_heading: "पेय सूची",
    },
    ja: {
      label: "日本語",
      nav_discover: "探す",
      nav_shield: "アレルゲン保護",
      nav_how: "仕組み",
      nav_standards: "データ基準",
      menu_profile: "プロフィール設定",
      menu_app: "アプリ設定",
      menu_logout: "ログアウト",
      hero_title: "飲む前に、ボトルの中身をひと目で。",
      hero_subtitle:
        "複雑な原材料表示をわかりやすいビジュアルに分解し、アレルゲンを自動で除外・警告します。",
      cta_explore: "ドリンクを見る",
      shield_heading: "アレルゲン除外シールド",
      catalog_heading: "ドリンクカタログ",
    },
  };

  /* ========================================================================
     3. PRESENTATION LAYER
     Auth screen, Profile Dropdown, Settings Modals, Catalog & Modals
     ======================================================================== */

  const MAX_COMPARE = 3;

  const state = {
    currentUser: null,
    authTab: "signin",
    searchQuery: "",
    activeCategory: "All",
    sortBy: "featured",
    selectedAllergens: [],
    hideUnverified: false,
    compareIds: [],
    spotlightId: "yuzu-ginger-tonic",
    activeModalId: null,
    lastFocusedElement: null,
    draftAvatarPhoto: "",
    draftAvatarColor: AVATAR_COLORS[0],
  };

  const els = {
    authView: document.getElementById("auth-view"),
    dashboardView: document.getElementById("dashboard-view"),
    tabSignin: document.getElementById("tab-signin"),
    tabSignup: document.getElementById("tab-signup"),
    signinForm: document.getElementById("signin-form"),
    signupForm: document.getElementById("signup-form"),
    familiarAccountsBox: document.getElementById("familiar-accounts-box"),
    familiarAccountsList: document.getElementById("familiar-accounts-list"),
    signinEmail: document.getElementById("signin-email"),
    signinPassword: document.getElementById("signin-password"),
    signinFeedback: document.getElementById("signin-feedback"),
    signupName: document.getElementById("signup-name"),
    signupEmail: document.getElementById("signup-email"),
    signupPassword: document.getElementById("signup-password"),
    signupPasswordChecker: document.getElementById("signup-password-checker"),
    signupGender: document.getElementById("signup-gender"),
    signupDob: document.getElementById("signup-dob"),
    signupAgeDisplay: document.getElementById("signup-age-display"),
    signupLanguage: document.getElementById("signup-language"),
    signupCountry: document.getElementById("signup-country"),
    signupAllergies: document.getElementById("signup-allergies"),
    signupFoodPrefs: document.getElementById("signup-food-prefs"),
    signupDrinkPrefs: document.getElementById("signup-drink-prefs"),
    signupFeedback: document.getElementById("signup-feedback"),

    profileTriggerBtn: document.getElementById("profile-trigger-btn"),
    profileDropdown: document.getElementById("profile-dropdown"),
    headerAvatar: document.getElementById("header-avatar"),
    headerUserName: document.getElementById("header-user-name"),
    dropdownAvatar: document.getElementById("dropdown-avatar"),
    dropdownUserName: document.getElementById("dropdown-user-name"),
    dropdownUserEmail: document.getElementById("dropdown-user-email"),
    dropdownUserLocale: document.getElementById("dropdown-user-locale"),
    dropdownLogoutBtn: document.getElementById("dropdown-logout-btn"),

    heroPersonalKicker: document.getElementById("hero-personal-kicker"),
    spotlightCard: document.getElementById("spotlight-card"),
    heroInspectBtn: document.getElementById("hero-inspect-btn"),
    allergenChips: document.getElementById("allergen-chips"),
    hideUnverifiedCheckbox: document.getElementById("hide-unverified-checkbox"),
    searchInput: document.getElementById("search-input"),
    sortSelect: document.getElementById("sort-select"),
    activeFiltersBar: document.getElementById("active-filters-bar"),
    activeFilterTokens: document.getElementById("active-filter-tokens"),
    resetAllBtn: document.getElementById("reset-all-btn"),
    categoryTabs: document.getElementById("category-tabs"),
    resultsSummary: document.getElementById("results-summary"),
    drinkGrid: document.getElementById("drink-grid"),
    emptyState: document.getElementById("empty-state"),
    emptyStateReason: document.getElementById("empty-state-reason"),
    emptyResetBtn: document.getElementById("empty-reset-btn"),
    compareTray: document.getElementById("compare-tray"),
    compareTrayCount: document.getElementById("compare-tray-count"),
    compareTrayItems: document.getElementById("compare-tray-items"),
    clearCompareBtn: document.getElementById("clear-compare-btn"),
    openCompareBtn: document.getElementById("open-compare-btn"),
    detailModalKicker: document.getElementById("detail-modal-kicker"),
    detailModalTitle: document.getElementById("detail-modal-title"),
    detailModalBody: document.getElementById("detail-modal-body"),
    compareModalBody: document.getElementById("compare-modal-body"),

    profileSettingsForm: document.getElementById("profile-settings-form"),
    settingsAvatarPreview: document.getElementById("settings-avatar-preview"),
    profilePhotoInput: document.getElementById("profile-photo-input"),
    removePhotoBtn: document.getElementById("remove-photo-btn"),
    avatarColorPresets: document.getElementById("avatar-color-presets"),
    profileNameInput: document.getElementById("profile-name-input"),
    profileEmailInput: document.getElementById("profile-email-input"),
    profileDobInput: document.getElementById("profile-dob-input"),
    profileAgeInput: document.getElementById("profile-age-input"),
    profileNewPassword: document.getElementById("profile-new-password"),
    profilePasswordChecker: document.getElementById("profile-password-checker"),
    profileConfirmPassword: document.getElementById("profile-confirm-password"),
    profileAllergiesGrid: document.getElementById("profile-allergies-grid"),
    profilePrefsGrid: document.getElementById("profile-prefs-grid"),
    profileSettingsFeedback: document.getElementById("profile-settings-feedback"),

    appLanguageSelect: document.getElementById("app-language-select"),
    appCountrySelect: document.getElementById("app-country-select"),
    settingsLogoutBtn: document.getElementById("settings-logout-btn"),
    toastRegion: document.getElementById("toast-region"),
  };

  const ICONS = {
    check: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>`,
    warning: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`,
    info: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>`,
    shieldAlert: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>`,
    closeMini: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`,
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message) {
    els.toastRegion.innerHTML = `<div class="toast-message">${escapeHtml(message)}</div>`;
    window.clearTimeout(showToast._timer);
    showToast._timer = window.setTimeout(() => {
      els.toastRegion.innerHTML = "";
    }, 2800);
  }

  function applyTheme(theme) {
    const mode = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", mode);
    document.querySelectorAll("[data-theme-choice]").forEach((btn) => {
      btn.setAttribute("aria-pressed", btn.dataset.themeChoice === mode ? "true" : "false");
    });
  }

  function applyLanguage(langCode) {
    const dict = I18N[langCode] || I18N.en;
    document.documentElement.setAttribute("lang", langCode || "en");
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });
  }

  function renderAvatarInto(containerEl, account, overridePhoto, overrideColor) {
    const photo = overridePhoto !== undefined ? overridePhoto : account.avatarPhoto;
    const color = overrideColor || account.avatarColor || AVATAR_COLORS[0];
    if (photo) {
      containerEl.style.backgroundColor = "transparent";
      containerEl.innerHTML = `<img src="${escapeHtml(photo)}" alt="${escapeHtml(account.name)}" />`;
    } else {
      containerEl.style.backgroundColor = color;
      containerEl.textContent = AccountDomain.getInitials(account.name);
    }
  }

  function renderChoiceChips(containerEl, items, selectedValues, inputName) {
    containerEl.innerHTML = items
      .map((item) => {
        const value = typeof item === "string" ? item : item.id;
        const label = typeof item === "string" ? item : item.label;
        const checked = selectedValues.includes(value);
        return `
          <label class="choice-chip ${checked ? "is-checked" : ""}">
            <input type="checkbox" name="${escapeHtml(inputName)}" value="${escapeHtml(value)}" ${
          checked ? "checked" : ""
        } />
            <span>${escapeHtml(label)}</span>
          </label>
        `;
      })
      .join("");
  }

  function readCheckedValues(containerEl) {
    return Array.from(containerEl.querySelectorAll("input[type='checkbox']:checked")).map(
      (input) => input.value
    );
  }

  /* ========================================================================
     Auth Rendering & Session Transitions
     ======================================================================== */

  function renderFamiliarAccounts() {
    const accounts = AccountRepository.listAccounts();
    if (accounts.length === 0) {
      els.familiarAccountsBox.hidden = true;
      return;
    }

    els.familiarAccountsBox.hidden = false;
    els.familiarAccountsList.innerHTML = accounts
      .map((acc) => {
        const age = AccountDomain.calculateAge(acc.dob);
        const ageMeta = age !== null ? `Age ${age}` : "";
        return `
          <button
            type="button"
            class="familiar-account-btn"
            data-familiar-email="${escapeHtml(acc.email)}"
          >
            <span class="familiar-account-left">
              <span class="avatar-circle" style="background-color:${escapeHtml(acc.avatarColor || AVATAR_COLORS[0])}">
                ${
                  acc.avatarPhoto
                    ? `<img src="${escapeHtml(acc.avatarPhoto)}" alt="" />`
                    : escapeHtml(AccountDomain.getInitials(acc.name))
                }
              </span>
              <span class="familiar-account-text">
                <strong>${escapeHtml(acc.name)}</strong>
                <span>${escapeHtml(acc.email)}${ageMeta ? ` · ${escapeHtml(ageMeta)}` : ""}</span>
              </span>
            </span>
            <span class="familiar-action-tag">Skip to Dashboard →</span>
          </button>
        `;
      })
      .join("");
  }

  function setAuthTab(tabName) {
    state.authTab = tabName;
    const isSignin = tabName === "signin";
    els.tabSignin.setAttribute("aria-selected", isSignin ? "true" : "false");
    els.tabSignup.setAttribute("aria-selected", !isSignin ? "true" : "false");
    els.signinForm.hidden = !isSignin;
    els.signupForm.hidden = isSignin;
    els.signinFeedback.hidden = true;
    els.signupFeedback.hidden = true;
  }

  function enterDashboard(account, welcomeMessage) {
    state.currentUser = account;
    state.selectedAllergens = account.allergies.slice();
    AccountRepository.setSessionEmail(account.email);

    applyTheme(account.theme || "light");
    applyLanguage(account.language || "en");

    els.authView.hidden = true;
    els.dashboardView.hidden = false;

    renderUserHeader();
    renderAll();

    if (welcomeMessage) {
      showToast(welcomeMessage);
    }
  }

  function logoutToAuth() {
    closeProfileDropdown();
    if (state.activeModalId) {
      closeModal(state.activeModalId);
    }
    AccountRepository.setSessionEmail(null);
    state.currentUser = null;
    state.compareIds = [];
    applyTheme("light");
    applyLanguage("en");

    els.dashboardView.hidden = true;
    els.authView.hidden = false;
    els.signinPassword.value = "";
    renderFamiliarAccounts();
    setAuthTab("signin");
    showToast("Logged out. Choose a familiar profile or sign in anytime.");
  }

  function renderUserHeader() {
    const user = state.currentUser;
    if (!user) return;

    const firstName = user.name.split(/\s+/)[0] || user.name;
    const age = AccountDomain.calculateAge(user.dob);
    const langLabel = (I18N[user.language] && I18N[user.language].label) || "English";

    els.headerUserName.textContent = firstName;
    els.dropdownUserName.textContent = user.name;
    els.dropdownUserEmail.textContent = user.email;
    els.dropdownUserLocale.textContent = `${age !== null ? `Age ${age} · ` : ""}${user.country} · ${langLabel}`;

    renderAvatarInto(els.headerAvatar, user);
    renderAvatarInto(els.dropdownAvatar, user);

    const prefLine =
      user.drinkPreferences && user.drinkPreferences.length > 0
        ? `Tailored for ${user.name} · ${user.drinkPreferences.slice(0, 2).join(" & ")}`
        : `Signed in as ${user.name} · ${user.country}`;
    els.heroPersonalKicker.textContent = prefLine;
  }

  function openProfileDropdown() {
    els.profileDropdown.hidden = false;
    els.profileTriggerBtn.setAttribute("aria-expanded", "true");
  }

  function closeProfileDropdown() {
    els.profileDropdown.hidden = true;
    els.profileTriggerBtn.setAttribute("aria-expanded", "false");
  }

  /* ========================================================================
     Profile Settings & App Settings Modals
     ======================================================================== */

  function openProfileSettingsModal() {
    const user = state.currentUser;
    if (!user) return;
    closeProfileDropdown();

    state.draftAvatarPhoto = user.avatarPhoto || "";
    state.draftAvatarColor = user.avatarColor || AVATAR_COLORS[0];

    els.profileNameInput.value = user.name;
    els.profileEmailInput.value = user.email;
    els.profileDobInput.value = user.dob || "";
    const age = AccountDomain.calculateAge(user.dob);
    els.profileAgeInput.value = age !== null ? `${age} years` : "Not set";
    els.profileNewPassword.value = "";
    els.profileNewPassword.type = "password";
    els.profileConfirmPassword.value = "";
    els.profilePasswordChecker.hidden = true;
    els.profileSettingsFeedback.hidden = true;

    renderAvatarInto(
      els.settingsAvatarPreview,
      user,
      state.draftAvatarPhoto,
      state.draftAvatarColor
    );
    renderAvatarColorPresets();

    renderChoiceChips(
      els.profileAllergiesGrid,
      ALLERGENS,
      user.allergies || [],
      "profile-allergies"
    );
    renderChoiceChips(
      els.profilePrefsGrid,
      [...FOOD_PREFERENCES, ...DRINK_PREFERENCES],
      [...(user.foodPreferences || []), ...(user.drinkPreferences || [])],
      "profile-prefs"
    );

    openModal("profile-modal");
  }

  function renderPasswordChecker(containerEl, password) {
    const analysis = AccountDomain.evaluatePasswordStrength(password);
    const hasInput = String(password || "").length > 0;
    containerEl.classList.toggle("is-strong", analysis.isStrong);

    const segmentClass = (index) => {
      if (!hasInput || index >= analysis.passedCount) return "";
      if (analysis.isStrong) return "is-strong";
      if (analysis.passedCount === 2) return "is-fair";
      return "is-weak";
    };

    const ruleIconMet = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
    const ruleIconPending = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle></svg>`;

    containerEl.innerHTML = `
      <div class="strength-header">
        <span>Password strength</span>
        <span class="strength-status">${escapeHtml(analysis.strengthLabel)} (${analysis.passedCount}/3)</span>
      </div>
      <div class="strength-meter" aria-hidden="true">
        <span class="strength-segment ${segmentClass(0)}"></span>
        <span class="strength-segment ${segmentClass(1)}"></span>
        <span class="strength-segment ${segmentClass(2)}"></span>
      </div>
      <ul class="password-rules">
        ${analysis.rules
          .map((rule) => {
            const stateClass = rule.met
              ? "is-met"
              : hasInput
              ? "is-unmet-active"
              : "";
            return `
              <li class="password-rule ${stateClass}">
                ${rule.met ? ruleIconMet : ruleIconPending}
                <span>${escapeHtml(rule.label)}</span>
              </li>
            `;
          })
          .join("")}
      </ul>
    `;
  }

  function renderAvatarColorPresets() {
    els.avatarColorPresets.innerHTML = AVATAR_COLORS.map(
      (hex) => `
      <button
        type="button"
        class="avatar-swatch ${state.draftAvatarColor === hex ? "is-selected" : ""}"
        style="background-color:${escapeHtml(hex)}"
        data-avatar-color="${escapeHtml(hex)}"
        aria-label="Select avatar background color ${escapeHtml(hex)}"
      ></button>
    `
    ).join("");
  }

  function openAppSettingsModal() {
    const user = state.currentUser;
    if (!user) return;
    closeProfileDropdown();

    els.appLanguageSelect.value = user.language || "en";
    els.appCountrySelect.value = user.country || "United States";
    applyTheme(user.theme || "light");
    openModal("app-settings-modal");
  }

  /* ========================================================================
     Beverage Artwork, Spotlight, Catalog & Compare Modals
     ======================================================================== */

  function renderBeverageSVG(drink, width = 140, height = 160) {
    const { body, band, cap } = drink.palette;
    const shortBrand = escapeHtml(drink.brand.toUpperCase());
    const shortTitle = escapeHtml(drink.name.split(" ").slice(0, 2).join(" "));
    const uid = escapeHtml(drink.id);

    if (drink.containerType === "can") {
      return `
        <svg width="${width}" height="${height}" viewBox="0 0 140 160" role="img" aria-label="${escapeHtml(drink.name)} beverage can">
          <defs>
            <linearGradient id="can-${uid}" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="${body}" />
              <stop offset="35%" stop-color="#ffffff" stop-opacity="0.72" />
              <stop offset="100%" stop-color="${body}" />
            </linearGradient>
          </defs>
          <ellipse cx="70" cy="147" rx="34" ry="5" fill="#101828" fill-opacity="0.16" />
          <path d="M40 24 L45 15 H95 L100 24 Z" fill="${cap}" stroke="#98A2B3" stroke-width="1.2" />
          <rect x="44" y="12" width="52" height="5" rx="2.5" fill="#E4E7EC" stroke="#98A2B3" stroke-width="1" />
          <rect x="38" y="24" width="64" height="118" rx="9" fill="${body}" stroke="#D0D5DD" stroke-width="1.2" />
          <rect x="38" y="24" width="64" height="118" rx="9" fill="url(#can-${uid})" opacity="0.55" />
          <rect x="38" y="52" width="64" height="52" fill="${band}" />
          <text x="70" y="72" text-anchor="middle" font-family="Outfit, sans-serif" font-size="9" font-weight="700" fill="#ffffff" letter-spacing="0.8">${shortBrand}</text>
          <text x="70" y="88" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="8.5" font-weight="600" fill="#ffffff">${shortTitle}</text>
          <circle cx="51" cy="40" r="2" fill="#ffffff" opacity="0.75" />
          <circle cx="56" cy="119" r="1.7" fill="#ffffff" opacity="0.7" />
          <circle cx="88" cy="126" r="2.2" fill="#ffffff" opacity="0.65" />
        </svg>
      `;
    }

    if (drink.containerType === "carton") {
      return `
        <svg width="${width}" height="${height}" viewBox="0 0 140 160" role="img" aria-label="${escapeHtml(drink.name)} beverage carton">
          <ellipse cx="70" cy="148" rx="36" ry="5" fill="#101828" fill-opacity="0.16" />
          <path d="M42 36 L70 16 L98 36 Z" fill="${body}" stroke="#CBD5E1" stroke-width="1.2" />
          <rect x="76" y="18" width="14" height="7" rx="2" fill="${cap}" />
          <rect x="42" y="36" width="56" height="108" rx="4" fill="${body}" stroke="#CBD5E1" stroke-width="1.2" />
          <rect x="42" y="60" width="56" height="54" fill="${band}" />
          <text x="70" y="81" text-anchor="middle" font-family="Outfit, sans-serif" font-size="8.5" font-weight="700" fill="#ffffff" letter-spacing="0.6">${shortBrand}</text>
          <text x="70" y="96" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="8" font-weight="600" fill="#ffffff">${shortTitle}</text>
          <line x1="42" y1="36" x2="98" y2="36" stroke="#CBD5E1" stroke-width="1.2" />
        </svg>
      `;
    }

    return `
      <svg width="${width}" height="${height}" viewBox="0 0 140 160" role="img" aria-label="${escapeHtml(drink.name)} beverage bottle">
        <ellipse cx="70" cy="148" rx="32" ry="5" fill="#101828" fill-opacity="0.16" />
        <rect x="57" y="14" width="26" height="11" rx="3" fill="${cap}" />
        <path d="M58 25 H82 L96 54 V136 C96 141 92 144 87 144 H53 C48 144 44 141 44 136 V54 Z" fill="${body}" stroke="#CBD5E1" stroke-width="1.3" />
        <rect x="44" y="68" width="52" height="50" fill="${band}" />
        <text x="70" y="88" text-anchor="middle" font-family="Outfit, sans-serif" font-size="8.5" font-weight="700" fill="#ffffff" letter-spacing="0.7">${shortBrand}</text>
        <text x="70" y="103" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="8" font-weight="600" fill="#ffffff">${shortTitle}</text>
        <path d="M53 56 C53 46 59 38 61 32" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" opacity="0.65" fill="none" />
      </svg>
    `;
  }

  function renderSafetyBanner(drink) {
    const safety = NutritionDomain.evaluateSafety(drink, state.selectedAllergens);

    if (safety.traceMatches.length > 0) {
      const names = safety.traceMatches.map((id) => NutritionDomain.getAllergenLabel(id)).join(", ");
      return `
        <div class="safety-banner is-trace">
          ${ICONS.warning}
          <span>May contain traces of ${escapeHtml(names)}${
            safety.isUnverified ? " · Allergen data unverified" : ""
          }</span>
        </div>
      `;
    }

    if (safety.isUnverified) {
      return `
        <div class="safety-banner is-unverified">
          ${ICONS.info}
          <span>Allergen status unverified — do not assume allergen-free</span>
        </div>
      `;
    }

    if (state.selectedAllergens.length > 0) {
      return `
        <div class="safety-banner is-safe">
          ${ICONS.check}
          <span>Verified free of selected allergens</span>
        </div>
      `;
    }

    if (drink.containsAllergens.length > 0) {
      const containsNames = drink.containsAllergens
        .map((id) => NutritionDomain.getAllergenLabel(id))
        .join(", ");
      return `
        <div class="safety-banner is-allergen-present">
          ${ICONS.shieldAlert}
          <span>Contains: ${escapeHtml(containsNames)}</span>
        </div>
      `;
    }

    return `
      <div class="safety-banner is-safe">
        ${ICONS.check}
        <span>No top-7 declared allergens</span>
      </div>
    `;
  }

  function renderSpotlight() {
    const spotlightDrinks = [
      DrinkRepository.getDrinkById("yuzu-ginger-tonic"),
      DrinkRepository.getDrinkById("oat-ceremonial-matcha"),
      DrinkRepository.getDrinkById("berry-almond-protein"),
    ].filter(Boolean);

    const active =
      spotlightDrinks.find((d) => d.id === state.spotlightId) || spotlightDrinks[0];
    if (!active) return;

    const cal = NutritionDomain.formatMetric(active.nutrition.calories, "kcal");
    const sug = NutritionDomain.formatMetric(active.nutrition.sugarG, "g");
    const pro = NutritionDomain.formatMetric(active.nutrition.proteinG, "g");

    const calPct = active.nutrition.calories
      ? Math.min(100, Math.round((active.nutrition.calories / 250) * 100))
      : 0;
    const sugPct =
      typeof active.nutrition.sugarG === "number"
        ? Math.min(100, Math.round((active.nutrition.sugarG / 25) * 100))
        : 0;
    const proPct =
      typeof active.nutrition.proteinG === "number"
        ? Math.min(100, Math.round((active.nutrition.proteinG / 25) * 100))
        : 0;

    els.spotlightCard.innerHTML = `
      <div class="spotlight-top-row">
        <span class="spotlight-label">Live Label Spotlight</span>
        <div class="spotlight-switcher" role="group" aria-label="Switch spotlight drink">
          ${spotlightDrinks
            .map(
              (d, idx) => `
            <button
              type="button"
              class="spotlight-switch-btn ${d.id === active.id ? "is-active" : ""}"
              data-spotlight-id="${escapeHtml(d.id)}"
            >
              0${idx + 1}
            </button>
          `
            )
            .join("")}
        </div>
      </div>

      <div class="spotlight-main">
        <div class="spotlight-visual">
          ${renderBeverageSVG(active, 130, 148)}
        </div>
        <div>
          <p class="spotlight-meta">${escapeHtml(active.category)} · ${escapeHtml(active.servingSize)}</p>
          <h3 class="spotlight-name">${escapeHtml(active.name)}</h3>
          <p class="spotlight-desc">${escapeHtml(active.description)}</p>
          <div class="spotlight-bars">
            <div class="mini-bar-row">
              <span class="mini-bar-label">Calories</span>
              <div class="mini-bar-track"><div class="mini-bar-fill" style="width:${calPct}%"></div></div>
              <span class="mini-bar-val tabular">${escapeHtml(cal.text)}</span>
            </div>
            <div class="mini-bar-row">
              <span class="mini-bar-label">Sugar</span>
              <div class="mini-bar-track"><div class="mini-bar-fill" style="width:${sugPct}%"></div></div>
              <span class="mini-bar-val tabular">${escapeHtml(sug.text)}</span>
            </div>
            <div class="mini-bar-row">
              <span class="mini-bar-label">Protein</span>
              <div class="mini-bar-track"><div class="mini-bar-fill" style="width:${proPct}%"></div></div>
              <span class="mini-bar-val tabular">${escapeHtml(pro.text)}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="spotlight-footer">
        ${renderSafetyBanner(active)}
        <button type="button" class="btn btn-secondary" data-inspect-id="${escapeHtml(active.id)}">
          Inspect Label
        </button>
      </div>
    `;
  }

  function renderAllergenChips() {
    const allergens = DrinkRepository.getAllergens();
    els.allergenChips.innerHTML = allergens
      .map((allergen) => {
        const isSelected = state.selectedAllergens.includes(allergen.id);
        return `
          <button
            type="button"
            class="allergen-chip"
            aria-pressed="${isSelected ? "true" : "false"}"
            data-allergen-id="${escapeHtml(allergen.id)}"
          >
            <span>${isSelected ? "Excluding: " : ""}${escapeHtml(allergen.label)}</span>
          </button>
        `;
      })
      .join("");
  }

  function renderCategoryTabs() {
    const categories = DrinkRepository.getCategories();
    els.categoryTabs.innerHTML = categories
      .map((cat) => {
        const isSelected = state.activeCategory === cat;
        return `
          <button
            type="button"
            role="tab"
            class="category-tab"
            aria-selected="${isSelected ? "true" : "false"}"
            data-category="${escapeHtml(cat)}"
          >
            ${escapeHtml(cat)}
          </button>
        `;
      })
      .join("");
  }

  function renderActiveFiltersBar() {
    const tokens = [];

    state.selectedAllergens.forEach((id) => {
      tokens.push({
        type: "allergen",
        value: id,
        label: `Exclude ${NutritionDomain.getAllergenLabel(id)}`,
      });
    });

    if (state.hideUnverified) {
      tokens.push({
        type: "unverified",
        value: "true",
        label: "Hide unverified labels",
      });
    }

    if (state.activeCategory !== "All") {
      tokens.push({
        type: "category",
        value: state.activeCategory,
        label: `Category: ${state.activeCategory}`,
      });
    }

    if (state.searchQuery.trim() !== "") {
      tokens.push({
        type: "search",
        value: state.searchQuery,
        label: `Search: "${state.searchQuery.trim()}"`,
      });
    }

    if (tokens.length === 0) {
      els.activeFiltersBar.hidden = true;
      els.activeFilterTokens.innerHTML = "";
      return;
    }

    els.activeFiltersBar.hidden = false;
    els.activeFilterTokens.innerHTML = tokens
      .map(
        (token) => `
        <button
          type="button"
          class="filter-token-btn"
          data-remove-filter-type="${escapeHtml(token.type)}"
          data-remove-filter-value="${escapeHtml(token.value)}"
          aria-label="Remove filter ${escapeHtml(token.label)}"
        >
          <span>${escapeHtml(token.label)}</span>
          ${ICONS.closeMini}
        </button>
      `
      )
      .join("");
  }

  function renderCatalog() {
    const allDrinks = DrinkRepository.getAllDrinks();
    const visibleDrinks = NutritionDomain.filterAndSortDrinks(allDrinks, state);
    const excludedCount = allDrinks.length - visibleDrinks.length;

    els.resultsSummary.textContent = `Showing ${visibleDrinks.length} of ${allDrinks.length} beverages${
      excludedCount > 0 ? ` (${excludedCount} filtered out)` : ""
    }`;

    if (visibleDrinks.length === 0) {
      els.drinkGrid.innerHTML = "";
      els.emptyState.hidden = false;
      const reasons = [];
      if (state.selectedAllergens.length > 0) {
        reasons.push(
          `excluding ${state.selectedAllergens
            .map((id) => NutritionDomain.getAllergenLabel(id))
            .join(", ")}`
        );
      }
      if (state.hideUnverified) reasons.push("hiding unverified labels");
      if (state.activeCategory !== "All") reasons.push(`category "${state.activeCategory}"`);
      if (state.searchQuery.trim()) reasons.push(`search "${state.searchQuery.trim()}"`);

      els.emptyStateReason.textContent = reasons.length
        ? `Active criteria (${reasons.join(" · ")}) matched 0 drinks.`
        : "Try adjusting your filters to view matching beverages.";
      return;
    }

    els.emptyState.hidden = true;
    els.drinkGrid.innerHTML = visibleDrinks
      .map((drink) => {
        const safety = NutritionDomain.evaluateSafety(drink, state.selectedAllergens);
        const cal = NutritionDomain.formatMetric(drink.nutrition.calories, "kcal");
        const sugar = NutritionDomain.formatMetric(drink.nutrition.sugarG, "g");
        const protein = NutritionDomain.formatMetric(drink.nutrition.proteinG, "g");
        const isCompared = state.compareIds.includes(drink.id);

        return `
          <article class="drink-card ${safety.traceMatches.length > 0 ? "has-trace-warning" : ""}">
            <div class="drink-visual-box">
              ${renderBeverageSVG(drink, 148, 168)}
            </div>
            <div class="drink-card-body">
              <p class="drink-meta-line">
                ${escapeHtml(drink.category)} · ${escapeHtml(drink.brand)} · ${escapeHtml(drink.servingSize)}
              </p>
              <h3 class="drink-title">${escapeHtml(drink.name)}</h3>
              <p class="drink-desc">${escapeHtml(drink.description)}</p>

              <div class="drink-nutrition-strip" aria-label="Key nutrition per serving">
                <div class="nutri-stat">
                  <span class="nutri-stat-label">Calories</span>
                  <span class="nutri-stat-value ${cal.isMissing ? "is-missing" : "tabular"}">
                    ${escapeHtml(cal.text)}
                  </span>
                </div>
                <div class="nutri-stat">
                  <span class="nutri-stat-label">Sugar</span>
                  <span class="nutri-stat-value ${sugar.isMissing ? "is-missing" : "tabular"}">
                    ${escapeHtml(sugar.text)}
                  </span>
                </div>
                <div class="nutri-stat">
                  <span class="nutri-stat-label">Protein</span>
                  <span class="nutri-stat-value ${protein.isMissing ? "is-missing" : "tabular"}">
                    ${escapeHtml(protein.text)}
                  </span>
                </div>
              </div>

              ${renderSafetyBanner(drink)}

              <div class="drink-card-actions">
                <button
                  type="button"
                  class="btn btn-secondary"
                  data-inspect-id="${escapeHtml(drink.id)}"
                >
                  Inspect Label
                </button>
                <button
                  type="button"
                  class="btn ${isCompared ? "btn-compare-active" : "btn-ghost"}"
                  data-compare-id="${escapeHtml(drink.id)}"
                  aria-pressed="${isCompared ? "true" : "false"}"
                >
                  ${isCompared ? "✓ Comparing" : "+ Compare"}
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function renderCompareTray() {
    if (state.compareIds.length === 0) {
      els.compareTray.hidden = true;
      return;
    }

    els.compareTray.hidden = false;
    els.compareTrayCount.textContent = `${state.compareIds.length} of ${MAX_COMPARE} selected`;

    const selectedDrinks = state.compareIds
      .map((id) => DrinkRepository.getDrinkById(id))
      .filter(Boolean);

    els.compareTrayItems.innerHTML = selectedDrinks
      .map(
        (drink) => `
        <span class="tray-chip">
          <span>${escapeHtml(drink.name)}</span>
          <button
            type="button"
            class="tray-chip-remove"
            data-remove-compare-id="${escapeHtml(drink.id)}"
            aria-label="Remove ${escapeHtml(drink.name)} from comparison"
          >
            ${ICONS.closeMini}
          </button>
        </span>
      `
      )
      .join("");

    els.openCompareBtn.disabled = selectedDrinks.length < 2;
    els.openCompareBtn.textContent =
      selectedDrinks.length < 2
        ? "Select 1 more to compare"
        : `Compare Side-by-Side (${selectedDrinks.length})`;
  }

  function renderDetailModal(drinkId) {
    const drink = DrinkRepository.getDrinkById(drinkId);
    if (!drink) return;

    const cal = NutritionDomain.formatMetric(drink.nutrition.calories, "");
    const sugar = NutritionDomain.formatMetric(drink.nutrition.sugarG, "g");
    const addedSugar = NutritionDomain.formatMetric(drink.nutrition.addedSugarG, "g");
    const protein = NutritionDomain.formatMetric(drink.nutrition.proteinG, "g");
    const fiber = NutritionDomain.formatMetric(drink.nutrition.fiberG, "g");
    const sodium = NutritionDomain.formatMetric(drink.nutrition.sodiumMg, "mg");
    const carbs = NutritionDomain.formatMetric(drink.nutrition.carbsG, "g");

    const ringRadius = 35;
    const ringCircumference = 2 * Math.PI * ringRadius;
    const calFraction =
      typeof drink.nutrition.calories === "number"
        ? Math.min(1, drink.nutrition.calories / 300)
        : 0;
    const ringDashOffset = ringCircumference * (1 - calFraction);

    const sugarBarPct =
      typeof drink.nutrition.sugarG === "number"
        ? Math.min(100, Math.round((drink.nutrition.sugarG / 30) * 100))
        : 0;
    const proteinBarPct =
      typeof drink.nutrition.proteinG === "number"
        ? Math.min(100, Math.round((drink.nutrition.proteinG / 25) * 100))
        : 0;
    const fiberBarPct =
      typeof drink.nutrition.fiberG === "number"
        ? Math.min(100, Math.round((drink.nutrition.fiberG / 10) * 100))
        : 0;

    const containsText =
      drink.containsAllergens.length > 0
        ? drink.containsAllergens.map((id) => NutritionDomain.getAllergenLabel(id)).join(", ")
        : drink.allergenStatus === "verified"
        ? "None of the 7 tracked major allergens"
        : "Not verified";

    const mayContainText =
      drink.mayContainAllergens.length > 0
        ? drink.mayContainAllergens.map((id) => NutritionDomain.getAllergenLabel(id)).join(", ")
        : drink.allergenStatus === "verified"
        ? "None declared by manufacturer"
        : "Unconfirmed (supplier audit pending)";

    els.detailModalKicker.textContent = `${drink.category} · ${drink.brand} · ${drink.servingSize}`;
    els.detailModalTitle.textContent = drink.name;

    els.detailModalBody.innerHTML = `
      <div class="detail-layout">
        <div>
          <div class="detail-visual-card">
            ${renderBeverageSVG(drink, 155, 175)}
          </div>

          <div class="macro-ring-row">
            <div class="calorie-ring-wrap" aria-label="Calories visual gauge">
              <svg width="84" height="84" viewBox="0 0 84 84" aria-hidden="true">
                <circle cx="42" cy="42" r="${ringRadius}" fill="none" stroke="var(--border-hairline)" stroke-width="7" />
                <circle
                  cx="42"
                  cy="42"
                  r="${ringRadius}"
                  fill="none"
                  stroke="#FF5D8F"
                  stroke-width="7"
                  stroke-linecap="round"
                  stroke-dasharray="${ringCircumference.toFixed(2)}"
                  stroke-dashoffset="${ringDashOffset.toFixed(2)}"
                  transform="rotate(-90 42 42)"
                />
              </svg>
              <div class="calorie-ring-center">
                <span class="calorie-ring-num tabular">${escapeHtml(cal.text)}</span>
                <span class="calorie-ring-unit">${cal.isMissing ? "" : "kcal"}</span>
              </div>
            </div>
            <div class="macro-bars-col">
              <div class="mini-bar-row">
                <span class="mini-bar-label">Sugar</span>
                <div class="mini-bar-track"><div class="mini-bar-fill" style="width:${sugarBarPct}%"></div></div>
                <span class="mini-bar-val tabular">${escapeHtml(sugar.text)}</span>
              </div>
              <div class="mini-bar-row">
                <span class="mini-bar-label">Protein</span>
                <div class="mini-bar-track"><div class="mini-bar-fill" style="width:${proteinBarPct}%"></div></div>
                <span class="mini-bar-val tabular">${escapeHtml(protein.text)}</span>
              </div>
              <div class="mini-bar-row">
                <span class="mini-bar-label">Fiber</span>
                <div class="mini-bar-track"><div class="mini-bar-fill" style="width:${fiberBarPct}%"></div></div>
                <span class="mini-bar-val tabular">${escapeHtml(fiber.text)}</span>
              </div>
            </div>
          </div>

          <h3 class="detail-section-title">Nutrition Facts (Per ${escapeHtml(drink.servingSize)})</h3>
          <table class="nutrition-table">
            <tbody>
              <tr>
                <th scope="row">Calories</th>
                <td class="${cal.isMissing ? "is-missing" : "tabular"}">${escapeHtml(cal.isMissing ? cal.text : `${cal.text} kcal`)}</td>
              </tr>
              <tr>
                <th scope="row">Total Carbohydrates</th>
                <td class="${carbs.isMissing ? "is-missing" : "tabular"}">${escapeHtml(carbs.text)}</td>
              </tr>
              <tr>
                <th scope="row">Total Sugars</th>
                <td class="${sugar.isMissing ? "is-missing" : "tabular"}">${escapeHtml(sugar.text)}</td>
              </tr>
              <tr>
                <th scope="row">Added Sugars</th>
                <td class="${addedSugar.isMissing ? "is-missing" : "tabular"}">${escapeHtml(addedSugar.text)}</td>
              </tr>
              <tr>
                <th scope="row">Protein</th>
                <td class="${protein.isMissing ? "is-missing" : "tabular"}">${escapeHtml(protein.text)}</td>
              </tr>
              <tr>
                <th scope="row">Dietary Fiber</th>
                <td class="${fiber.isMissing ? "is-missing" : "tabular"}">${escapeHtml(fiber.text)}</td>
              </tr>
              <tr>
                <th scope="row">Sodium</th>
                <td class="${sodium.isMissing ? "is-missing" : "tabular"}">${escapeHtml(sodium.text)}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div>
          ${renderSafetyBanner(drink)}

          <h3 class="detail-section-title">Allergen Declaration Summary</h3>
          <div class="allergen-summary-box">
            <p><strong>Contains:</strong> ${escapeHtml(containsText)}</p>
            <p><strong>May contain (traces):</strong> ${escapeHtml(mayContainText)}</p>
            <p><strong>Verification Status:</strong> ${
              drink.allergenStatus === "verified" ? "Verified by label audit" : "Unverified"
            }</p>
          </div>

          <h3 class="detail-section-title">Structured Ingredient Breakdown</h3>
          <ul class="ingredient-list">
            ${drink.ingredients
              .map((ing) => {
                const hasAllergen = ing.allergens.length > 0;
                const allergenNames = ing.allergens
                  .map((id) => NutritionDomain.getAllergenLabel(id))
                  .join(", ");
                return `
                  <li class="ingredient-item ${hasAllergen ? "is-allergen" : ""}">
                    <div class="ingredient-head">
                      <span class="ingredient-name">
                        ${escapeHtml(ing.name)}${
                          hasAllergen ? ` · Allergen: ${escapeHtml(allergenNames)}` : ""
                        }
                      </span>
                      <span class="ingredient-role">${escapeHtml(ing.role)}</span>
                    </div>
                    <p class="ingredient-note">${escapeHtml(ing.explanation)}</p>
                  </li>
                `;
              })
              .join("")}
          </ul>

          <p class="source-meta">
            <strong>Source:</strong> ${escapeHtml(drink.dataSource)} ·
            <strong>Last verified:</strong> <span class="tabular">${escapeHtml(drink.verifiedDate)}</span>
          </p>
        </div>
      </div>
    `;

    openModal("detail-modal");
  }

  function renderCompareModal() {
    const drinks = state.compareIds
      .map((id) => DrinkRepository.getDrinkById(id))
      .filter(Boolean);
    if (drinks.length < 2) return;

    const leaders = NutritionDomain.getComparisonLeaders(drinks);

    const buildMetricRow = (label, key, unit, leaderId) => `
      <tr>
        <th scope="row" class="compare-row-label">${escapeHtml(label)}</th>
        ${drinks
          .map((d) => {
            const formatted = NutritionDomain.formatMetric(d.nutrition[key], unit);
            const isBest = !formatted.isMissing && leaderId === d.id;
            return `<td class="${formatted.isMissing ? "is-missing" : "tabular"} ${
              isBest ? "compare-best" : ""
            }">${escapeHtml(formatted.text)}${isBest ? " (Best)" : ""}</td>`;
          })
          .join("")}
      </tr>
    `;

    els.compareModalBody.innerHTML = `
      <div class="compare-table-wrap">
        <table class="compare-table">
          <thead>
            <tr>
              <th scope="col">Metric</th>
              ${drinks
                .map(
                  (d) => `
                <th scope="col">
                  <span class="compare-col-brand">${escapeHtml(d.brand)} · ${escapeHtml(d.servingSize)}</span>
                  ${escapeHtml(d.name)}
                </th>
              `
                )
                .join("")}
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row" class="compare-row-label">Category</th>
              ${drinks.map((d) => `<td>${escapeHtml(d.category)}</td>`).join("")}
            </tr>
            ${buildMetricRow("Calories", "calories", "kcal", leaders.minCaloriesId)}
            ${buildMetricRow("Total Sugar", "sugarG", "g", leaders.minSugarId)}
            ${buildMetricRow("Added Sugar", "addedSugarG", "g", null)}
            ${buildMetricRow("Protein", "proteinG", "g", leaders.maxProteinId)}
            ${buildMetricRow("Dietary Fiber", "fiberG", "g", null)}
            ${buildMetricRow("Sodium", "sodiumMg", "mg", null)}
            <tr>
              <th scope="row" class="compare-row-label">Contains Allergens</th>
              ${drinks
                .map((d) => {
                  const text =
                    d.containsAllergens.length > 0
                      ? d.containsAllergens
                          .map((id) => NutritionDomain.getAllergenLabel(id))
                          .join(", ")
                      : d.allergenStatus === "verified"
                      ? "None declared"
                      : "Unverified";
                  return `<td>${escapeHtml(text)}</td>`;
                })
                .join("")}
            </tr>
            <tr>
              <th scope="row" class="compare-row-label">May Contain (Traces)</th>
              ${drinks
                .map((d) => {
                  const text =
                    d.mayContainAllergens.length > 0
                      ? d.mayContainAllergens
                          .map((id) => NutritionDomain.getAllergenLabel(id))
                          .join(", ")
                      : d.allergenStatus === "verified"
                      ? "None declared"
                      : "Unconfirmed";
                  return `<td>${escapeHtml(text)}</td>`;
                })
                .join("")}
            </tr>
            <tr>
              <th scope="row" class="compare-row-label">Verification Status</th>
              ${drinks
                .map(
                  (d) =>
                    `<td>${
                      d.allergenStatus === "verified"
                        ? `Verified (${escapeHtml(d.verifiedDate)})`
                        : "Unverified — check package"
                    }</td>`
                )
                .join("")}
            </tr>
          </tbody>
        </table>
      </div>
    `;

    openModal("compare-modal");
  }

  function openModal(modalId) {
    state.lastFocusedElement = document.activeElement;
    state.activeModalId = modalId;
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    const closeBtn = modal.querySelector(".modal-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.hidden = true;
    state.activeModalId = null;
    document.body.style.overflow = "";
    if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === "function") {
      state.lastFocusedElement.focus();
    }
  }

  function toggleCompare(drinkId) {
    const idx = state.compareIds.indexOf(drinkId);
    if (idx !== -1) {
      state.compareIds.splice(idx, 1);
    } else {
      if (state.compareIds.length >= MAX_COMPARE) {
        showToast(`You can compare up to ${MAX_COMPARE} beverages at a time.`);
        return;
      }
      state.compareIds.push(drinkId);
    }
    renderCatalog();
    renderCompareTray();
  }

  function resetAllFilters() {
    state.searchQuery = "";
    state.activeCategory = "All";
    state.sortBy = "featured";
    state.selectedAllergens = [];
    state.hideUnverified = false;

    els.searchInput.value = "";
    els.sortSelect.value = "featured";
    els.hideUnverifiedCheckbox.checked = false;
    renderAll();
  }

  function renderAll() {
    renderSpotlight();
    renderAllergenChips();
    renderCategoryTabs();
    renderActiveFiltersBar();
    renderCatalog();
    renderCompareTray();
  }

  /* ========================================================================
     Event Wiring
     ======================================================================== */

  function bindAuthEvents() {
    renderFamiliarAccounts();
    renderPasswordChecker(els.signupPasswordChecker, els.signupPassword.value);
    renderChoiceChips(els.signupAllergies, ALLERGENS, [], "signup-allergies");
    renderChoiceChips(els.signupFoodPrefs, FOOD_PREFERENCES, [], "signup-food-prefs");
    renderChoiceChips(els.signupDrinkPrefs, DRINK_PREFERENCES, [], "signup-drink-prefs");

    // Live checkbox chip visual toggle
    document.addEventListener("change", (event) => {
      const cb = event.target;
      if (cb.matches(".choice-chip input[type='checkbox']")) {
        const chip = cb.closest(".choice-chip");
        if (chip) chip.classList.toggle("is-checked", cb.checked);
      }
    });

    // Show / hide password toggle
    document.addEventListener("click", (event) => {
      const toggleBtn = event.target.closest("[data-toggle-password]");
      if (!toggleBtn) return;
      const input = document.getElementById(toggleBtn.dataset.togglePassword);
      if (!input) return;
      const showing = input.type === "text";
      input.type = showing ? "password" : "text";
      toggleBtn.textContent = showing ? "Show" : "Hide";
      toggleBtn.setAttribute("aria-pressed", showing ? "false" : "true");
    });

    // Live strong password checker on signup
    els.signupPassword.addEventListener("input", () => {
      renderPasswordChecker(els.signupPasswordChecker, els.signupPassword.value);
    });

    // Switch between Sign In & Create Account
    document.addEventListener("click", (event) => {
      const tabBtn = event.target.closest("[data-auth-tab]");
      if (tabBtn) {
        setAuthTab(tabBtn.dataset.authTab);
      }
    });

    // Familiar ID quick-login -> skips onboarding straight to dashboard
    els.familiarAccountsList.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-familiar-email]");
      if (!btn) return;
      const account = AccountRepository.findByEmail(btn.dataset.familiarEmail);
      if (!account) return;
      enterDashboard(account, `Welcome back, ${account.name}! Allergy shield loaded.`);
    });

    // Live DOB -> Age calculation
    els.signupDob.addEventListener("change", () => {
      const age = AccountDomain.calculateAge(els.signupDob.value);
      els.signupAgeDisplay.value =
        age !== null ? `${age} years old` : "Enter a valid past date of birth";
    });

    // Standard Sign In form
    els.signinForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const result = AccountDomain.authenticate(els.signinEmail.value, els.signinPassword.value);
      if (!result.ok) {
        els.signinFeedback.textContent = result.error;
        els.signinFeedback.hidden = false;
        return;
      }
      els.signinFeedback.hidden = true;
      enterDashboard(result.account, `Signed in as ${result.account.name}.`);
    });

    // Create Account / Onboarding form
    els.signupForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const result = AccountDomain.registerAccount({
        name: els.signupName.value,
        email: els.signupEmail.value,
        password: els.signupPassword.value,
        dob: els.signupDob.value,
        gender: els.signupGender.value,
        language: els.signupLanguage.value,
        country: els.signupCountry.value,
        allergies: readCheckedValues(els.signupAllergies),
        foodPreferences: readCheckedValues(els.signupFoodPrefs),
        drinkPreferences: readCheckedValues(els.signupDrinkPrefs),
      });

      if (!result.ok) {
        els.signupFeedback.textContent = result.error;
        els.signupFeedback.hidden = false;
        if (!AccountDomain.evaluatePasswordStrength(els.signupPassword.value).isStrong) {
          els.signupPassword.focus();
        }
        return;
      }

      els.signupFeedback.hidden = true;
      els.signupForm.reset();
      els.signupPassword.type = "password";
      renderPasswordChecker(els.signupPasswordChecker, "");
      els.signupAgeDisplay.value = "Select date of birth";
      enterDashboard(result.account, `Profile created for ${result.account.name}.`);
    });
  }

  function bindDashboardEvents() {
    // Right-hand Profile Picture Dropdown
    els.profileTriggerBtn.addEventListener("click", (event) => {
      event.stopPropagation();
      const isOpen = !els.profileDropdown.hidden;
      if (isOpen) {
        closeProfileDropdown();
      } else {
        openProfileDropdown();
      }
    });

    document.addEventListener("click", (event) => {
      if (!els.profileDropdown.hidden && !event.target.closest("#profile-menu-wrap")) {
        closeProfileDropdown();
      }
    });

    document.addEventListener("click", (event) => {
      const openSettingsBtn = event.target.closest("[data-open-settings]");
      if (!openSettingsBtn) return;
      const targetModal = openSettingsBtn.dataset.openSettings;
      if (targetModal === "profile-modal") openProfileSettingsModal();
      if (targetModal === "app-settings-modal") openAppSettingsModal();
    });

    els.dropdownLogoutBtn.addEventListener("click", logoutToAuth);
    els.settingsLogoutBtn.addEventListener("click", logoutToAuth);

    // Profile Settings Form Events
    els.profileDobInput.addEventListener("change", () => {
      const age = AccountDomain.calculateAge(els.profileDobInput.value);
      els.profileAgeInput.value = age !== null ? `${age} years` : "Invalid date";
    });

    els.profileNewPassword.addEventListener("input", () => {
      const pwd = els.profileNewPassword.value;
      if (pwd.length === 0) {
        els.profilePasswordChecker.hidden = true;
        return;
      }
      els.profilePasswordChecker.hidden = false;
      renderPasswordChecker(els.profilePasswordChecker, pwd);
    });

    els.profilePhotoInput.addEventListener("change", (event) => {
      const file = event.target.files && event.target.files[0];
      if (!file) return;
      if (file.size > 1.5 * 1024 * 1024) {
        els.profileSettingsFeedback.textContent =
          "Please select an image smaller than 1.5 MB.";
        els.profileSettingsFeedback.classList.remove("is-success");
        els.profileSettingsFeedback.hidden = false;
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        state.draftAvatarPhoto = String(reader.result || "");
        renderAvatarInto(
          els.settingsAvatarPreview,
          state.currentUser,
          state.draftAvatarPhoto,
          state.draftAvatarColor
        );
      };
      reader.readAsDataURL(file);
    });

    els.removePhotoBtn.addEventListener("click", () => {
      state.draftAvatarPhoto = "";
      els.profilePhotoInput.value = "";
      renderAvatarInto(
        els.settingsAvatarPreview,
        state.currentUser,
        "",
        state.draftAvatarColor
      );
    });

    els.avatarColorPresets.addEventListener("click", (event) => {
      const swatch = event.target.closest("[data-avatar-color]");
      if (!swatch) return;
      state.draftAvatarColor = swatch.dataset.avatarColor;
      renderAvatarColorPresets();
      renderAvatarInto(
        els.settingsAvatarPreview,
        state.currentUser,
        state.draftAvatarPhoto,
        state.draftAvatarColor
      );
    });

    els.profileSettingsForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!state.currentUser) return;

      const combinedPrefs = readCheckedValues(els.profilePrefsGrid);
      const foodPrefs = combinedPrefs.filter((p) => FOOD_PREFERENCES.includes(p));
      const drinkPrefs = combinedPrefs.filter((p) => DRINK_PREFERENCES.includes(p));

      const result = AccountDomain.updateProfile(state.currentUser, {
        name: els.profileNameInput.value,
        email: els.profileEmailInput.value,
        dob: els.profileDobInput.value,
        newPassword: els.profileNewPassword.value,
        confirmPassword: els.profileConfirmPassword.value,
        allergies: readCheckedValues(els.profileAllergiesGrid),
        foodPreferences: foodPrefs,
        drinkPreferences: drinkPrefs,
        avatarPhoto: state.draftAvatarPhoto,
        avatarColor: state.draftAvatarColor,
      });

      if (!result.ok) {
        els.profileSettingsFeedback.textContent = result.error;
        els.profileSettingsFeedback.classList.remove("is-success");
        els.profileSettingsFeedback.hidden = false;
        return;
      }

      state.currentUser = result.account;
      state.selectedAllergens = result.account.allergies.slice();
      renderUserHeader();
      renderAll();
      closeModal("profile-modal");
      showToast("Profile & allergy settings saved.");
    });

    // App Settings (Light/Dark Mode, Language, Country)
    document.addEventListener("click", (event) => {
      const themeBtn = event.target.closest("[data-theme-choice]");
      if (!themeBtn || !state.currentUser) return;
      const chosenTheme = themeBtn.dataset.themeChoice;
      state.currentUser = { ...state.currentUser, theme: chosenTheme };
      AccountRepository.updateAccount(state.currentUser.email, state.currentUser);
      applyTheme(chosenTheme);
      showToast(chosenTheme === "dark" ? "Dark mode enabled." : "Light mode enabled.");
    });

    els.appLanguageSelect.addEventListener("change", () => {
      if (!state.currentUser) return;
      const lang = els.appLanguageSelect.value;
      state.currentUser = { ...state.currentUser, language: lang };
      AccountRepository.updateAccount(state.currentUser.email, state.currentUser);
      applyLanguage(lang);
      renderUserHeader();
      showToast(`Language updated to ${I18N[lang] ? I18N[lang].label : lang}.`);
    });

    els.appCountrySelect.addEventListener("change", () => {
      if (!state.currentUser) return;
      const country = els.appCountrySelect.value;
      state.currentUser = { ...state.currentUser, country };
      AccountRepository.updateAccount(state.currentUser.email, state.currentUser);
      renderUserHeader();
      showToast(`Country updated to ${country}.`);
    });

    // Catalog, Spotlight & Compare Events
    els.heroInspectBtn.addEventListener("click", () => {
      renderDetailModal(state.spotlightId);
    });

    els.spotlightCard.addEventListener("click", (event) => {
      const switchBtn = event.target.closest("[data-spotlight-id]");
      if (switchBtn) {
        state.spotlightId = switchBtn.dataset.spotlightId;
        renderSpotlight();
        return;
      }
      const inspectBtn = event.target.closest("[data-inspect-id]");
      if (inspectBtn) {
        renderDetailModal(inspectBtn.dataset.inspectId);
      }
    });

    els.allergenChips.addEventListener("click", (event) => {
      const chip = event.target.closest("[data-allergen-id]");
      if (!chip) return;
      const id = chip.dataset.allergenId;
      const idx = state.selectedAllergens.indexOf(id);
      if (idx === -1) {
        state.selectedAllergens.push(id);
      } else {
        state.selectedAllergens.splice(idx, 1);
      }
      renderAll();
    });

    els.hideUnverifiedCheckbox.addEventListener("change", (event) => {
      state.hideUnverified = event.target.checked;
      renderAll();
    });

    els.searchInput.addEventListener("input", (event) => {
      state.searchQuery = event.target.value;
      renderActiveFiltersBar();
      renderCatalog();
    });

    els.sortSelect.addEventListener("change", (event) => {
      state.sortBy = event.target.value;
      renderCatalog();
    });

    els.categoryTabs.addEventListener("click", (event) => {
      const tab = event.target.closest("[data-category]");
      if (!tab) return;
      state.activeCategory = tab.dataset.category;
      renderCategoryTabs();
      renderActiveFiltersBar();
      renderCatalog();
    });

    els.activeFilterTokens.addEventListener("click", (event) => {
      const tokenBtn = event.target.closest("[data-remove-filter-type]");
      if (!tokenBtn) return;
      const { removeFilterType, removeFilterValue } = tokenBtn.dataset;

      if (removeFilterType === "allergen") {
        state.selectedAllergens = state.selectedAllergens.filter((id) => id !== removeFilterValue);
      } else if (removeFilterType === "unverified") {
        state.hideUnverified = false;
        els.hideUnverifiedCheckbox.checked = false;
      } else if (removeFilterType === "category") {
        state.activeCategory = "All";
      } else if (removeFilterType === "search") {
        state.searchQuery = "";
        els.searchInput.value = "";
      }
      renderAll();
    });

    els.resetAllBtn.addEventListener("click", resetAllFilters);
    els.emptyResetBtn.addEventListener("click", resetAllFilters);

    els.drinkGrid.addEventListener("click", (event) => {
      const inspectBtn = event.target.closest("[data-inspect-id]");
      if (inspectBtn) {
        renderDetailModal(inspectBtn.dataset.inspectId);
        return;
      }
      const compareBtn = event.target.closest("[data-compare-id]");
      if (compareBtn) {
        toggleCompare(compareBtn.dataset.compareId);
      }
    });

    els.compareTrayItems.addEventListener("click", (event) => {
      const removeBtn = event.target.closest("[data-remove-compare-id]");
      if (removeBtn) {
        toggleCompare(removeBtn.dataset.removeCompareId);
      }
    });

    els.clearCompareBtn.addEventListener("click", () => {
      state.compareIds = [];
      renderCatalog();
      renderCompareTray();
    });

    els.openCompareBtn.addEventListener("click", renderCompareModal);

    document.addEventListener("click", (event) => {
      const closeBtn = event.target.closest("[data-close-modal]");
      if (closeBtn) {
        closeModal(closeBtn.dataset.closeModal);
        return;
      }
      if (
        state.activeModalId &&
        event.target.classList &&
        event.target.classList.contains("modal-backdrop")
      ) {
        closeModal(state.activeModalId);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        if (!els.profileDropdown.hidden) {
          closeProfileDropdown();
          els.profileTriggerBtn.focus();
          return;
        }
        if (state.activeModalId) {
          closeModal(state.activeModalId);
        }
      }
    });
  }

  function init() {
    bindAuthEvents();
    bindDashboardEvents();

    const activeEmail = AccountRepository.getSessionEmail();
    const existingSessionUser = activeEmail ? AccountRepository.findByEmail(activeEmail) : null;

    if (existingSessionUser) {
      enterDashboard(existingSessionUser);
    } else {
      els.authView.hidden = false;
      els.dashboardView.hidden = true;
      setAuthTab("signin");
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
