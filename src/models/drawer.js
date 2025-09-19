export const menuData = [
  { label: "Dashboard", icon: "speedometer-outline", screen: "DashboardHome" },
  {
    label: "Users",
    icon: "people-outline",
    children: [
      { label: "Add User", screen: "AddUser", icon: "person-add-outline" },
      { label: "User List", screen: "UserList", icon: "list-outline" },
      { label: "Roles & Permissions", screen: "Roles", icon: "shield-checkmark-outline" },
    ]
  },
  {
    label: "Courses",
    icon: "book-outline",
    children: [
      { label: "Add Course", screen: "AddCourse", icon: "add-circle-outline" },
      { label: "Course List", screen: "CourseList", icon: "albums-outline" },
      { label: "Categories", screen: "CourseCategories", icon: "pricetags-outline" },
    ]
  },
  {
    label: "Reports",
    icon: "bar-chart-outline",
    children: [
      { label: "User Reports", screen: "UserReports", icon: "document-text-outline" },
      { label: "Course Reports", screen: "CourseReports", icon: "analytics-outline" },
      { label: "System Logs", screen: "SystemLogs", icon: "file-tray-full-outline" },
    ]
  },
  {
    label: "Settings",
    icon: "settings-outline",
    children: [
      { label: "General", screen: "GeneralSettings", icon: "cog-outline" },
      { label: "Notifications", screen: "NotificationSettings", icon: "notifications-outline" },
      { label: "Profile", screen: "ProfileSettings", icon: "person-circle-outline" },
    ]
  },
  {
    label: "Support",
    icon: "help-circle-outline",
    children: [
      { label: "FAQs", screen: "FAQs", icon: "help-buoy-outline" },
      { label: "Contact Support", screen: "ContactSupport", icon: "call-outline" },
    ]
  }
]
