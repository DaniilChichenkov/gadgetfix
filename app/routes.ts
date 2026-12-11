import {
  index,
  layout,
  prefix,
  route,
  type RouteConfig,
} from "@react-router/dev/routes";

export default [
  // Language redirect
  index("routes/index.tsx"),

  ...prefix("/:lang", [
    layout("layouts/MainLayout.tsx", [
      // Home page
      index("routes/home.tsx"),

      // Services routes
      // Services page
      route("services", "routes/services.tsx"),
      // Services for device category
      route("services/:deviceCategory", "routes/deviceCategoryService.tsx"),
      // Selected service of certain device category (Ex.: Smartphones - Screen repair)
      route(
        "services/:deviceCategory/:selectedService",
        "routes/selectedServiceForDeviceCategory.tsx",
      ),

      // Price routes
      route("prices", "routes/prices.tsx"),

      // All blog routes
      route("blog", "routes/blog.tsx"),

      // Blog article route
      route("blog/:articleId", "routes/blogArticle.tsx"),

      // All portflio route
      route("our-works", "routes/ourWorks.tsx"),

      // Individual portfolio case route
      route("our-works/:caseId", "routes/ourWorksIndividualCase.tsx"),

      // About
      route("about", "routes/about.tsx"),
    ]),

    // Admin dashboard
    // prefix("dashboard", [layout("layouts/AdminLayout.tsx", [
    //
    // ])]),
    //
    route("dashboard", "layouts/AdminLayout.tsx"),

    // Login for employees
    route("/login-employee", "routes/loginEmployee.tsx"),
  ]),

  // Admin routes
] satisfies RouteConfig;
