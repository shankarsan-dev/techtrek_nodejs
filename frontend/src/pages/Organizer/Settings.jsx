// "use client"

// import { useState } from "react"
// import { User, Bell, Shield, CreditCard, Camera, Save, Eye, EyeOff } from "lucide-react"

// const OrganizerSettings = () => {
//   const [activeTab, setActiveTab] = useState("profile")
//   const [loading, setLoading] = useState(false)
//   const [showPassword, setShowPassword] = useState(false)
//   const [profileImage, setProfileImage] = useState("/placeholder.svg?height=100&width=100")

//   // Profile form state
//   const [profileData, setProfileData] = useState({
//     name: "John Organizer",
//     email: "john@techevents.com",
//     phone: "+1 (555) 123-4567",
//     company: "Tech Events Inc.",
//     website: "https://techevents.com",
//     bio: "Passionate event organizer with 5+ years of experience in tech community building.",
//     location: "San Francisco, CA",
//   })

//   // Notification preferences
//   const [notifications, setNotifications] = useState({
//     email_bookings: true,
//     email_reminders: true,
//     email_marketing: false,
//     sms_bookings: true,
//     sms_reminders: false,
//     push_bookings: true,
//     push_reminders: true,
//   })

//   // Security settings
//   const [securityData, setSecurityData] = useState({
//     current_password: "",
//     new_password: "",
//     confirm_password: "",
//     two_factor_enabled: false,
//   })

//   const tabs = [
//     { id: "profile", name: "Profile", icon: User },
//     { id: "notifications", name: "Notifications", icon: Bell },
//     { id: "security", name: "Security", icon: Shield },
//     { id: "billing", name: "Billing", icon: CreditCard },
//   ]

//   const handleProfileSubmit = async (e) => {
//     e.preventDefault()
//     setLoading(true)

//     try {
//       // Mock API call
//       await new Promise((resolve) => setTimeout(resolve, 1000))
//       console.log("Profile updated:", profileData)
//     } catch (error) {
//       console.error("Error updating profile:", error)
//     } finally {
//       setLoading(false)
//     }
//   }

//   const handleNotificationSubmit = async (e) => {
//     e.preventDefault()
//     setLoading(true)

//     try {
//       // Mock API call
//       await new Promise((resolve) => setTimeout(resolve, 500))
//       console.log("Notifications updated:", notifications)
//     } catch (error) {
//       console.error("Error updating notifications:", error)
//     } finally {
//       setLoading(false)
//     }
//   }

//   const handleSecuritySubmit = async (e) => {
//     e.preventDefault()
//     setLoading(true)

//     try {
//       // Mock API call
//       await new Promise((resolve) => setTimeout(resolve, 1000))
//       console.log("Security updated:", securityData)
//     } catch (error) {
//       console.error("Error updating security:", error)
//     } finally {
//       setLoading(false)
//     }
//   }

//   const handleImageUpload = (e) => {
//     const file = e.target.files[0]
//     if (file) {
//       const reader = new FileReader()
//       reader.onloadend = () => {
//         setProfileImage(reader.result)
//       }
//       reader.readAsDataURL(file)
//     }
//   }

//   const ProfileTab = () => (
//     <form onSubmit={handleProfileSubmit} className="space-y-6">
//       {/* Profile Image */}
//       <div className="flex items-center space-x-6">
//         <div className="relative">
//           <img src={profileImage || "/placeholder.svg"} alt="Profile" className="h-24 w-24 rounded-full object-cover" />
//           <label className="absolute bottom-0 right-0 bg-blue-600 text-white p-2 rounded-full cursor-pointer hover:bg-blue-700">
//             <Camera className="h-4 w-4" />
//             <input type="file" className="sr-only" accept="image/*" onChange={handleImageUpload} />
//           </label>
//         </div>
//         <div>
//           <h3 className="text-lg font-medium text-gray-900">Profile Photo</h3>
//           <p className="text-sm text-gray-500">Update your profile photo</p>
//         </div>
//       </div>

//       {/* Basic Information */}
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
//           <input
//             type="text"
//             value={profileData.name}
//             onChange={(e) => setProfileData((prev) => ({ ...prev, name: e.target.value }))}
//             className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//             required
//           />
//         </div>

//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
//           <input
//             type="email"
//             value={profileData.email}
//             onChange={(e) => setProfileData((prev) => ({ ...prev, email: e.target.value }))}
//             className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//             required
//           />
//         </div>

//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
//           <input
//             type="tel"
//             value={profileData.phone}
//             onChange={(e) => setProfileData((prev) => ({ ...prev, phone: e.target.value }))}
//             className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//           />
//         </div>

//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-2">Company</label>
//           <input
//             type="text"
//             value={profileData.company}
//             onChange={(e) => setProfileData((prev) => ({ ...prev, company: e.target.value }))}
//             className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//           />
//         </div>

//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-2">Website</label>
//           <input
//             type="url"
//             value={profileData.website}
//             onChange={(e) => setProfileData((prev) => ({ ...prev, website: e.target.value }))}
//             className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//           />
//         </div>

//         <div>
//           <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
//           <input
//             type="text"
//             value={profileData.location}
//             onChange={(e) => setProfileData((prev) => ({ ...prev, location: e.target.value }))}
//             className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//           />
//         </div>
//       </div>

//       <div>
//         <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
//         <textarea
//           value={profileData.bio}
//           onChange={(e) => setProfileData((prev) => ({ ...prev, bio: e.target.value }))}
//           rows={4}
//           className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//           placeholder="Tell us about yourself..."
//         />
//       </div>

//       <div className="flex justify-end">
//         <button
//           type="submit"
//           disabled={loading}
//           className="flex items-center px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
//         >
//           <Save className="h-4 w-4 mr-2" />
//           {loading ? "Saving..." : "Save Changes"}
//         </button>
//       </div>
//     </form>
//   )

//   const NotificationsTab = () => (
//     <form onSubmit={handleNotificationSubmit} className="space-y-6">
//       <div>
//         <h3 className="text-lg font-medium text-gray-900 mb-4">Email Notifications</h3>
//         <div className="space-y-4">
//           <div className="flex items-center justify-between">
//             <div>
//               <p className="text-sm font-medium text-gray-900">New Bookings</p>
//               <p className="text-sm text-gray-500">Get notified when someone books your event</p>
//             </div>
//             <input
//               type="checkbox"
//               checked={notifications.email_bookings}
//               onChange={(e) => setNotifications((prev) => ({ ...prev, email_bookings: e.target.checked }))}
//               className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
//             />
//           </div>

//           <div className="flex items-center justify-between">
//             <div>
//               <p className="text-sm font-medium text-gray-900">Event Reminders</p>
//               <p className="text-sm text-gray-500">Reminders about upcoming events</p>
//             </div>
//             <input
//               type="checkbox"
//               checked={notifications.email_reminders}
//               onChange={(e) => setNotifications((prev) => ({ ...prev, email_reminders: e.target.checked }))}
//               className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
//             />
//           </div>

//           <div className="flex items-center justify-between">
//             <div>
//               <p className="text-sm font-medium text-gray-900">Marketing Updates</p>
//               <p className="text-sm text-gray-500">Tips and updates about event organizing</p>
//             </div>
//             <input
//               type="checkbox"
//               checked={notifications.email_marketing}
//               onChange={(e) => setNotifications((prev) => ({ ...prev, email_marketing: e.target.checked }))}
//               className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
//             />
//           </div>
//         </div>
//       </div>

//       <div>
//         <h3 className="text-lg font-medium text-gray-900 mb-4">SMS Notifications</h3>
//         <div className="space-y-4">
//           <div className="flex items-center justify-between">
//             <div>
//               <p className="text-sm font-medium text-gray-900">New Bookings</p>
//               <p className="text-sm text-gray-500">SMS alerts for new bookings</p>
//             </div>
//             <input
//               type="checkbox"
//               checked={notifications.sms_bookings}
//               onChange={(e) => setNotifications((prev) => ({ ...prev, sms_bookings: e.target.checked }))}
//               className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
//             />
//           </div>

//           <div className="flex items-center justify-between">
//             <div>
//               <p className="text-sm font-medium text-gray-900">Event Reminders</p>
//               <p className="text-sm text-gray-500">SMS reminders about upcoming events</p>
//             </div>
//             <input
//               type="checkbox"
//               checked={notifications.sms_reminders}
//               onChange={(e) => setNotifications((prev) => ({ ...prev, sms_reminders: e.target.checked }))}
//               className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
//             />
//           </div>
//         </div>
//       </div>

//       <div>
//         <h3 className="text-lg font-medium text-gray-900 mb-4">Push Notifications</h3>
//         <div className="space-y-4">
//           <div className="flex items-center justify-between">
//             <div>
//               <p className="text-sm font-medium text-gray-900">New Bookings</p>
//               <p className="text-sm text-gray-500">Push notifications for new bookings</p>
//             </div>
//             <input
//               type="checkbox"
//               checked={notifications.push_bookings}
//               onChange={(e) => setNotifications((prev) => ({ ...prev, push_bookings: e.target.checked }))}
//               className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
//             />
//           </div>

//           <div className="flex items-center justify-between">
//             <div>
//               <p className="text-sm font-medium text-gray-900">Event Reminders</p>
//               <p className="text-sm text-gray-500">Push reminders about upcoming events</p>
//             </div>
//             <input
//               type="checkbox"
//               checked={notifications.push_reminders}
//               onChange={(e) => setNotifications((prev) => ({ ...prev, push_reminders: e.target.checked }))}
//               className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
//             />
//           </div>
//         </div>
//       </div>

//       <div className="flex justify-end">
//         <button
//           type="submit"
//           disabled={loading}
//           className="flex items-center px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
//         >
//           <Save className="h-4 w-4 mr-2" />
//           {loading ? "Saving..." : "Save Preferences"}
//         </button>
//       </div>
//     </form>
//   )

//   const SecurityTab = () => (
//     <div className="space-y-6">
//       <form onSubmit={handleSecuritySubmit} className="space-y-6">
//         <div>
//           <h3 className="text-lg font-medium text-gray-900 mb-4">Change Password</h3>
//           <div className="space-y-4">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">Current Password</label>
//               <div className="relative">
//                 <input
//                   type={showPassword ? "text" : "password"}
//                   value={securityData.current_password}
//                   onChange={(e) => setSecurityData((prev) => ({ ...prev, current_password: e.target.value }))}
//                   className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//                 />
//                 <button
//                   type="button"
//                   onClick={() => setShowPassword(!showPassword)}
//                   className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
//                 >
//                   {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
//                 </button>
//               </div>
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">New Password</label>
//               <input
//                 type="password"
//                 value={securityData.new_password}
//                 onChange={(e) => setSecurityData((prev) => ({ ...prev, new_password: e.target.value }))}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-2">Confirm New Password</label>
//               <input
//                 type="password"
//                 value={securityData.confirm_password}
//                 onChange={(e) => setSecurityData((prev) => ({ ...prev, confirm_password: e.target.value }))}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
//               />
//             </div>
//           </div>
//         </div>

//         <div className="flex justify-end">
//           <button
//             type="submit"
//             disabled={loading}
//             className="flex items-center px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
//           >
//             <Save className="h-4 w-4 mr-2" />
//             {loading ? "Updating..." : "Update Password"}
//           </button>
//         </div>
//       </form>

//       <div className="border-t pt-6">
//         <h3 className="text-lg font-medium text-gray-900 mb-4">Two-Factor Authentication</h3>
//         <div className="flex items-center justify-between">
//           <div>
//             <p className="text-sm font-medium text-gray-900">Enable 2FA</p>
//             <p className="text-sm text-gray-500">Add an extra layer of security to your account</p>
//           </div>
//           <button
//             onClick={() => setSecurityData((prev) => ({ ...prev, two_factor_enabled: !prev.two_factor_enabled }))}
//             className={`relative inline-flex h-6 w-11 items-center justify-center rounded-full transition-colors ${
//               securityData.two_factor_enabled ? "bg-blue-600" : "bg-gray-200"
//             }`}
//           >
//             <span
//               className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
//                 securityData.two_factor_enabled ? "translate-x-5" : "translate-x-1"
//               }`}
//             />
//           </button>
//         </div>
//         {securityData.two_factor_enabled && (
//           <div className="mt-4 p-4 bg-blue-50 rounded-lg">
//             <p className="text-sm text-blue-800">
//               Two-factor authentication is enabled. You'll need to use your authenticator app to sign in.
//             </p>
//           </div>
//         )}
//       </div>

//       <div className="border-t pt-6">
//         <h3 className="text-lg font-medium text-gray-900 mb-4">Active Sessions</h3>
//         <div className="space-y-3">
//           <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
//             <div>
//               <p className="text-sm font-medium text-gray-900">Current Session</p>
//               <p className="text-sm text-gray-500">Chrome on macOS • San Francisco, CA</p>
//             </div>
//             <span className="text-sm text-green-600">Active</span>
//           </div>
//           <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
//             <div>
//               <p className="text-sm font-medium text-gray-900">Mobile App</p>
//               <p className="text-sm text-gray-500">iPhone • Last active 2 hours ago</p>
//             </div>
//             <button className="text-sm text-red-600 hover:text-red-800">Revoke</button>
//           </div>
//         </div>
//       </div>
//     </div>
//   )

//   const BillingTab = () => (
//     <div className="space-y-6">
//       <div>
//         <h3 className="text-lg font-medium text-gray-900 mb-4">Current Plan</h3>
//         <div className="border border-gray-200 rounded-lg p-6">
//           <div className="flex items-center justify-between">
//             <div>
//               <h4 className="text-lg font-semibold text-gray-900">Professional Plan</h4>
//               <p className="text-sm text-gray-500">Perfect for growing event organizers</p>
//             </div>
//             <div className="text-right">
//               <p className="text-2xl font-bold text-gray-900">$29</p>
//               <p className="text-sm text-gray-500">per month</p>
//             </div>
//           </div>
//           <div className="mt-4 pt-4 border-t border-gray-200">
//             <ul className="space-y-2 text-sm text-gray-600">
//               <li>• Up to 50 events per month</li>
//               <li>• Unlimited attendees</li>
//               <li>• Advanced analytics</li>
//               <li>• Priority support</li>
//             </ul>
//           </div>
//           <div className="mt-6 flex space-x-3">
//             <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Upgrade Plan</button>
//             <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
//               Cancel Subscription
//             </button>
//           </div>
//         </div>
//       </div>

//       <div>
//         <h3 className="text-lg font-medium text-gray-900 mb-4">Payment Method</h3>
//         <div className="border border-gray-200 rounded-lg p-6">
//           <div className="flex items-center space-x-4">
//             <div className="w-12 h-8 bg-blue-600 rounded flex items-center justify-center">
//               <span className="text-white text-xs font-bold">VISA</span>
//             </div>
//             <div>
//               <p className="text-sm font-medium text-gray-900">•••• •••• •••• 4242</p>
//               <p className="text-sm text-gray-500">Expires 12/25</p>
//             </div>
//           </div>
//           <div className="mt-4 flex space-x-3">
//             <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
//               Update Payment Method
//             </button>
//             <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50">
//               Add Payment Method
//             </button>
//           </div>
//         </div>
//       </div>

//       <div>
//         <h3 className="text-lg font-medium text-gray-900 mb-4">Billing History</h3>
//         <div className="border border-gray-200 rounded-lg overflow-hidden">
//           <table className="min-w-full divide-y divide-gray-200">
//             <thead className="bg-gray-50">
//               <tr>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                   Description
//                 </th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                   Amount
//                 </th>
//                 <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                   Status
//                 </th>
//                 <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
//                   Invoice
//                 </th>
//               </tr>
//             </thead>
//             <tbody className="bg-white divide-y divide-gray-200">
//               <tr>
//                 <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Jan 1, 2024</td>
//                 <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Professional Plan</td>
//                 <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">$29.00</td>
//                 <td className="px-6 py-4 whitespace-nowrap">
//                   <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
//                     Paid
//                   </span>
//                 </td>
//                 <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
//                   <button className="text-blue-600 hover:text-blue-900">Download</button>
//                 </td>
//               </tr>
//               <tr>
//                 <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Dec 1, 2023</td>
//                 <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Professional Plan</td>
//                 <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">$29.00</td>
//                 <td className="px-6 py-4 whitespace-nowrap">
//                   <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
//                     Paid
//                   </span>
//                 </td>
//                 <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
//                   <button className="text-blue-600 hover:text-blue-900">Download</button>
//                 </td>
//               </tr>
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   )

//   const renderTabContent = () => {
//     switch (activeTab) {
//       case "profile":
//         return <ProfileTab />
//       case "notifications":
//         return <NotificationsTab />
//       case "security":
//         return <SecurityTab />
//       case "billing":
//         return <BillingTab />
//       default:
//         return <ProfileTab />
//     }
//   }

//   return (
//     <div className="min-h-screen bg-gray-50">
//       <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         {/* Header */}
//         <div className="mb-8">
//           <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
//           <p className="text-gray-600">Manage your account settings and preferences</p>
//         </div>

//         <div className="bg-white rounded-lg shadow-sm">
//           {/* Tabs */}
//           <div className="border-b border-gray-200">
//             <nav className="flex space-x-8 px-6">
//               {tabs.map((tab) => {
//                 const Icon = tab.icon
//                 return (
//                   <button
//                     key={tab.id}
//                     onClick={() => setActiveTab(tab.id)}
//                     className={`flex items-center py-4 px-1 border-b-2 font-medium text-sm transition-colors ${
//                       activeTab === tab.id
//                         ? "border-blue-500 text-blue-600"
//                         : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
//                     }`}
//                   >
//                     <Icon className="h-4 w-4 mr-2" />
//                     {tab.name}
//                   </button>
//                 )
//               })}
//             </nav>
//           </div>

//           {/* Tab Content */}
//           <div className="p-6">{renderTabContent()}</div>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default OrganizerSettings
// // "use client"

// // import { CheckCircle, Eye, EyeOff, Loader2, Lock } from "lucide-react"
// // import { useState } from "react"
// // import { userService } from "../../services/userService"

// // const ChangePassword = () => {
// //   const [form, setForm] = useState({
// //     current_password: "",
// //     new_password: "",
// //     confirm_password: ""
// //   })
// //   const [showCurrent, setShowCurrent] = useState(false)
// //   const [showNew, setShowNew] = useState(false)
// //   const [showConfirm, setShowConfirm] = useState(false)
// //   const [loading, setLoading] = useState(false)
// //   const [success, setSuccess] = useState("")
// //   const [error, setError] = useState("")

// //   const handleChange = (e) => {
// //     setForm({
// //       ...form,
// //       [e.target.name]: e.target.value
// //     })
// //     // Clear messages when user starts typing
// //     setError("")
// //     setSuccess("")
// //   }

// //   const handleSubmit = async (e) => {
// //     e.preventDefault()
// //     setLoading(true)
// //     setError("")
// //     setSuccess("")
    
// //     if (form.new_password !== form.confirm_password) {
// //       setError("New passwords do not match")
// //       setLoading(false)
// //       return
// //     }
    
// //     if (form.new_password.length < 8) {
// //       setError("Password must be at least 8 characters")
// //       setLoading(false)
// //       return
// //     }
    
// //     try {
// //       const response = await userService.changePassword({
// //         current_password: form.current_password,
// //         new_password: form.new_password,
// //         new_password_confirmation: form.confirm_password
// //       })
      
// //       if (response.success) {
// //         setSuccess("Password changed successfully!")
// //         setForm({
// //           current_password: "",
// //           new_password: "",
// //           confirm_password: ""
// //         })
// //       } else {
// //         setError(response.message || "Failed to change password")
// //       }
// //     } catch (err) {
// //       setError(err.response?.data?.message || "An error occurred")
// //     } finally {
// //       setLoading(false)
// //     }
// //   }

// //   return (
// //     <div className="max-w-lg mx-auto">
// //       <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 md:p-8">
// //         <div className="flex items-center gap-3 mb-6">
// //           <div className="p-3 bg-blue-100 rounded-lg">
// //             <Lock className="h-6 w-6 text-blue-600" />
// //           </div>
// //           <div>
// //             <h2 className="text-xl font-bold text-gray-900">Change Password</h2>
// //             <p className="text-gray-600">Update your account password</p>
// //           </div>
// //         </div>

// //         {error && (
// //           <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4">
// //             <p className="text-red-700 text-sm">{error}</p>
// //           </div>
// //         )}

// //         {success && (
// //           <div className="mb-6 bg-emerald-50 border border-emerald-200 rounded-lg p-4">
// //             <div className="flex items-center">
// //               <CheckCircle className="h-5 w-5 text-emerald-600 mr-3" />
// //               <p className="text-emerald-700 text-sm">{success}</p>
// //             </div>
// //           </div>
// //         )}

// //         <form onSubmit={handleSubmit} className="space-y-4">
// //           <div>
// //             <label className="block text-sm font-medium text-gray-700 mb-2">
// //               Current Password
// //             </label>
// //             <div className="relative">
// //               <input
// //                 type={showCurrent ? "text" : "password"}
// //                 name="current_password"
// //                 value={form.current_password}
// //                 onChange={handleChange}
// //                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent pr-10"
// //                 placeholder="Enter current password"
// //                 required
// //               />
// //               <button
// //                 type="button"
// //                 onClick={() => setShowCurrent(!showCurrent)}
// //                 className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
// //               >
// //                 {showCurrent ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
// //               </button>
// //             </div>
// //           </div>

// //           <div>
// //             <label className="block text-sm font-medium text-gray-700 mb-2">
// //               New Password
// //             </label>
// //             <div className="relative">
// //               <input
// //                 type={showNew ? "text" : "password"}
// //                 name="new_password"
// //                 value={form.new_password}
// //                 onChange={handleChange}
// //                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent pr-10"
// //                 placeholder="Enter new password"
// //                 required
// //                 minLength={8}
// //               />
// //               <button
// //                 type="button"
// //                 onClick={() => setShowNew(!showNew)}
// //                 className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
// //               >
// //                 {showNew ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
// //               </button>
// //             </div>
// //             <p className="text-xs text-gray-500 mt-2">
// //               Must be at least 8 characters long
// //             </p>
// //           </div>

// //           <div>
// //             <label className="block text-sm font-medium text-gray-700 mb-2">
// //               Confirm New Password
// //             </label>
// //             <div className="relative">
// //               <input
// //                 type={showConfirm ? "text" : "password"}
// //                 name="confirm_password"
// //                 value={form.confirm_password}
// //                 onChange={handleChange}
// //                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent pr-10"
// //                 placeholder="Confirm new password"
// //                 required
// //               />
// //               <button
// //                 type="button"
// //                 onClick={() => setShowConfirm(!showConfirm)}
// //                 className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
// //               >
// //                 {showConfirm ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
// //               </button>
// //             </div>
// //           </div>

// //           <button
// //             type="submit"
// //             disabled={loading}
// //             className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium disabled:opacity-50 flex items-center justify-center gap-2 mt-6"
// //           >
// //             {loading ? (
// //               <>
// //                 <Loader2 className="h-4 w-4 animate-spin" />
// //                 Changing Password...
// //               </>
// //             ) : (
// //               "Change Password"
// //             )}
// //           </button>
// //         </form>
// //       </div>
// //     </div>
// //   )
// // }

// // export default ChangePassword
// "use client"

// import { AlertCircle, CheckCircle, Eye, EyeOff, Loader2, Lock } from "lucide-react"
// import { useState } from "react"
// import { userService } from "../../services/userService"

// const ChangePassword = () => {
//   const [form, setForm] = useState({
//     current_password: "",
//     new_password: "",
//     confirm_password: ""
//   })
//   const [showCurrent, setShowCurrent] = useState(false)
//   const [showNew, setShowNew] = useState(false)
//   const [showConfirm, setShowConfirm] = useState(false)
//   const [loading, setLoading] = useState(false)
//   const [success, setSuccess] = useState("")
//   const [error, setError] = useState("")

//   const handleChange = (e) => {
//     const { name, value } = e.target
//     setForm(prev => ({
//       ...prev,
//       [name]: value
//     }))
//     // Clear messages when user starts typing
//     if (error || success) {
//       setError("")
//       setSuccess("")
//     }
//   }

//   const validateForm = () => {
//     if (!form.current_password.trim()) {
//       setError("Current password is required")
//       return false
//     }
    
//     if (!form.new_password.trim()) {
//       setError("New password is required")
//       return false
//     }
    
//     if (form.new_password.length < 8) {
//       setError("New password must be at least 8 characters")
//       return false
//     }
    
//     if (form.new_password !== form.confirm_password) {
//       setError("New passwords do not match")
//       return false
//     }
    
//     return true
//   }

// //   const handleSubmit = async (e) => {
// //     e.preventDefault()
    
// //     if (!validateForm()) {
// //       return
// //     }
    
// //     setLoading(true)
// //     setError("")
// //     setSuccess("")
    
// //     try {
// //       const response = await userService.changePassword({
// //         current_password: form.current_password,
// //         new_password: form.new_password,
// //         new_password_confirmation: form.confirm_password
// //       })
      
// //       if (response.success) {
// //         setSuccess("Password changed successfully!")
// //         // Clear form
// //         setForm({
// //           current_password: "",
// //           new_password: "",
// //           confirm_password: ""
// //         })
// //         setShowCurrent(false)
// //         setShowNew(false)
// //         setShowConfirm(false)
// //       } else {
// //         setError(response.message || "Failed to change password")
// //       }
// //     } catch (err) {
// //       setError(err.response?.data?.message || "An error occurred. Please try again.")
// //     } finally {
// //       setLoading(false)
// //     }
// //   }
// const handleSubmit = async (e) => {
//   e.preventDefault()
  
//   if (!validateForm()) {
//     return
//   }
  
//   setLoading(true)
//   setError("")
//   setSuccess("")
  
//   try {
//     const response = await userService.changePassword({
//       current_password: form.current_password,
//       new_password: form.new_password,
//       new_password_confirmation: form.confirm_password
//     })
    
//     // Handle both response structures
//     let successData = response
    
//     // If response has a data property (full axios response)
//     if (response && response.data !== undefined) {
//       successData = response.data
//     }
    
//     // Now check the success flag
//     if (successData && successData.success === true) {
//       setSuccess(successData.message || "Password changed successfully!")
//       // Clear form
//       setForm({
//         current_password: "",
//         new_password: "",
//         confirm_password: ""
//       })
//       setShowCurrent(false)
//       setShowNew(false)
//       setShowConfirm(false)
//     } else {
//       setError(successData?.message || "Failed to change password")
//     }
//   } catch (err) {
//     setError(err.response?.data?.message || "An error occurred. Please try again.")
//   } finally {
//     setLoading(false)
//   }
// }
//   return (
//     <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
//       <div className="p-6 md:p-8">
//         <div className="flex items-center gap-3 mb-6">
//           <div className="p-3 bg-blue-100 rounded-lg">
//             <Lock className="h-6 w-6 text-blue-600" />
//           </div>
//           <div>
//             <h2 className="text-xl font-bold text-gray-900">Change Password</h2>
//             <p className="text-gray-600">Verify your current password and set a new one</p>
//           </div>
//         </div>

//         {/* Error Message */}
//         {error && (
//           <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4">
//             <div className="flex items-start">
//               <AlertCircle className="h-5 w-5 text-red-600 mr-3 mt-0.5 flex-shrink-0" />
//               <p className="text-red-700 text-sm">{error}</p>
//             </div>
//           </div>
//         )}

//         {/* Success Message */}
//         {success && (
//           <div className="mb-6 bg-emerald-50 border border-emerald-200 rounded-lg p-4">
//             <div className="flex items-start">
//               <CheckCircle className="h-5 w-5 text-emerald-600 mr-3 mt-0.5 flex-shrink-0" />
//               <div>
//                 <p className="text-emerald-700 text-sm font-medium">{success}</p>
//                 <p className="text-emerald-600 text-xs mt-1">
//                   Your password has been updated successfully. Use your new password next time you log in.
//                 </p>
//               </div>
//             </div>
//           </div>
//         )}

//         <form onSubmit={handleSubmit} className="space-y-4">
//             {/* Current Password */}
//             <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Current Password
//                 </label>
//                 <div className="relative">
//                 <input
//                     type={showCurrent ? "text" : "password"}
//                     name="current_password"
//                     value={form.current_password}
//                     onChange={handleChange}
//                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors pr-10"
//                     placeholder="Enter your current password"
//                 />
//                 <button
//                     type="button"
//                     onClick={() => setShowCurrent(!showCurrent)}
//                     className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
//                 >
//                     {showCurrent ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
//                 </button>
//                 </div>
//             </div>

//           {/* New Password */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               New Password
//             </label>
//             <div className="relative">
//               <input
//                 type={showNew ? "text" : "password"}
//                 name="new_password"
//                 value={form.new_password}
//                 onChange={handleChange}
//                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors pr-10"
//                 placeholder="Enter new password (min. 8 characters)"
//                 minLength={8}
//               />
//               <button
//                 type="button"
//                 onClick={() => setShowNew(!showNew)}
//                 className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
//               >
//                 {showNew ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
//               </button>
//             </div>
//             <p className="text-xs text-gray-500 mt-2">
//               Must be at least 8 characters long
//             </p>
//           </div>

//           {/* Confirm New Password */}
//           <div>
//             <label className="block text-sm font-medium text-gray-700 mb-2">
//               Confirm New Password
//             </label>
//             <div className="relative">
//               <input
//                 type={showConfirm ? "text" : "password"}
//                 name="confirm_password"
//                 value={form.confirm_password}
//                 onChange={handleChange}
//                 className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors pr-10"
//                 placeholder="Confirm new password"
//               />
//               <button
//                 type="button"
//                 onClick={() => setShowConfirm(!showConfirm)}
//                 className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
//               >
//                 {showConfirm ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
//               </button>
//             </div>
//           </div>

//           {/* Password Requirements */}
//           <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
//             <p className="text-sm font-medium text-gray-900 mb-2">Password Requirements</p>
//             <ul className="text-xs text-gray-600 space-y-1">
//               <li className={`flex items-center ${form.new_password.length >= 8 ? 'text-emerald-600' : ''}`}>
//                 {form.new_password.length >= 8 ? (
//                   <CheckCircle className="h-3 w-3 mr-2 flex-shrink-0" />
//                 ) : (
//                   <div className="h-3 w-3 rounded-full border border-gray-400 mr-2 flex-shrink-0"></div>
//                 )}
//                 At least 8 characters long
//               </li>
//               <li className={`flex items-center ${/[A-Z]/.test(form.new_password) ? 'text-emerald-600' : ''}`}>
//                 {/[A-Z]/.test(form.new_password) ? (
//                   <CheckCircle className="h-3 w-3 mr-2 flex-shrink-0" />
//                 ) : (
//                   <div className="h-3 w-3 rounded-full border border-gray-400 mr-2 flex-shrink-0"></div>
//                 )}
//                 Contains uppercase letter
//               </li>
//               <li className={`flex items-center ${/[a-z]/.test(form.new_password) ? 'text-emerald-600' : ''}`}>
//                 {/[a-z]/.test(form.new_password) ? (
//                   <CheckCircle className="h-3 w-3 mr-2 flex-shrink-0" />
//                 ) : (
//                   <div className="h-3 w-3 rounded-full border border-gray-400 mr-2 flex-shrink-0"></div>
//                 )}
//                 Contains lowercase letter
//               </li>
//               <li className={`flex items-center ${/\d/.test(form.new_password) ? 'text-emerald-600' : ''}`}>
//                 {/\d/.test(form.new_password) ? (
//                   <CheckCircle className="h-3 w-3 mr-2 flex-shrink-0" />
//                 ) : (
//                   <div className="h-3 w-3 rounded-full border border-gray-400 mr-2 flex-shrink-0"></div>
//                 )}
//                 Contains number
//               </li>
//             </ul>
//           </div>

//           {/* Submit Button */}
//           <button
//             type="submit"
//             disabled={loading}
//             className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium disabled:opacity-50 transition-colors flex items-center justify-center gap-2 mt-4"
//           >
//             {loading ? (
//               <>
//                 <Loader2 className="h-4 w-4 animate-spin" />
//                 Changing Password...
//               </>
//             ) : (
//               "Change Password"
//             )}
//           </button>
//         </form>

//         {/* Security Tips */}
//         <div className="mt-8 pt-6 border-t border-gray-200">
//           <p className="text-sm font-medium text-gray-900 mb-2">Security Tips</p>
//           <ul className="text-xs text-gray-600 space-y-1">
//             <li>• Use a unique password that you don't use elsewhere</li>
//             <li>• Consider using a password manager</li>
//             <li>• Update your password regularly</li>
//             <li>• Never share your password with anyone</li>
//           </ul>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default ChangePassword

"use client"

import { AlertCircle, CheckCircle, Eye, EyeOff, Loader2, Lock } from "lucide-react"
import { useEffect, useState } from "react"
import { userService } from "../../services/userService"

const OrganizerSettings = () => {
  const [form, setForm] = useState({
    current_password: "",
    new_password: "",
    confirm_password: ""
  })
  const [showCurrent, setShowCurrent] = useState(false)
  const [showNew, setShowNew] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState("")
  const [error, setError] = useState("")

  // Prevent browser autofill
  useEffect(() => {
    // Force clear any autofilled values
    setTimeout(() => {
      setForm({
        current_password: "",
        new_password: "",
        confirm_password: ""
      })
    }, 100)
  }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({
      ...prev,
      [name]: value
    }))
    // Clear messages when user starts typing
    if (error || success) {
      setError("")
      setSuccess("")
    }
  }

  const validateForm = () => {
    if (!form.current_password.trim()) {
      setError("Current password is required")
      return false
    }
    
    if (!form.new_password.trim()) {
      setError("New password is required")
      return false
    }
    
    if (form.new_password.length < 8) {
      setError("New password must be at least 8 characters")
      return false
    }
    
    if (form.new_password !== form.confirm_password) {
      setError("New passwords do not match")
      return false
    }
    
    return true
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }
    
    setLoading(true)
    setError("")
    setSuccess("")
    
    try {
      const response = await userService.changePassword({
        current_password: form.current_password,
        new_password: form.new_password,
        new_password_confirmation: form.confirm_password
      })
      
      // FIX: Access response.data instead of response
      if (response.data?.success) {
        const successMessage = response.data.message || "Password changed successfully!"
        setSuccess(successMessage)
        
        // SHOW ALERT ON SUCCESS
        alert(successMessage)
        
        // Clear form
        setForm({
          current_password: "",
          new_password: "",
          confirm_password: ""
        })
        setShowCurrent(false)
        setShowNew(false)
        setShowConfirm(false)
      } else {
        setError(response.data?.message || "Failed to change password")
      }
    } catch (err) {
      setError(err.response?.data?.message || "An error occurred. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-6 md:p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="p-3 bg-blue-100 rounded-lg">
            <Lock className="h-6 w-6 text-blue-600" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900">Change Password</h2>
            <p className="text-gray-600">Verify your current password and set a new one</p>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-start">
              <AlertCircle className="h-5 w-5 text-red-600 mr-3 mt-0.5 flex-shrink-0" />
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          </div>
        )}

        {/* Success Message */}
        {success && (
          <div className="mb-6 bg-emerald-50 border border-emerald-200 rounded-lg p-4">
            <div className="flex items-start">
              <CheckCircle className="h-5 w-5 text-emerald-600 mr-3 mt-0.5 flex-shrink-0" />
              <div>
                <p className="text-emerald-700 text-sm font-medium">{success}</p>
                <p className="text-emerald-600 text-xs mt-1">
                  Your password has been updated successfully. Use your new password next time you log in.
                </p>
              </div>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Current Password - DISABLE AUTOFILL */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Current Password
            </label>
            <div className="relative">
              <input
                type={showCurrent ? "text" : "password"}
                name="current_password"
                value={form.current_password}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors pr-10"
                placeholder="Enter your current password"
                autoComplete="new-password" // Disables autofill
                readOnly // Prevents autofill
                onFocus={(e) => e.target.removeAttribute('readonly')} // Allow typing when focused
              />
              <button
                type="button"
                onClick={() => setShowCurrent(!showCurrent)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showCurrent ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* New Password - Also disable autofill */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              New Password
            </label>
            <div className="relative">
              <input
                type={showNew ? "text" : "password"}
                name="new_password"
                value={form.new_password}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors pr-10"
                placeholder="Enter new password (min. 8 characters)"
                minLength={8}
                autoComplete="new-password"
              />
              <button
                type="button"
                onClick={() => setShowNew(!showNew)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showNew ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Must be at least 8 characters long
            </p>
          </div>

          {/* Confirm New Password - Also disable autofill */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Confirm New Password
            </label>
            <div className="relative">
              <input
                type={showConfirm ? "text" : "password"}
                name="confirm_password"
                value={form.confirm_password}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors pr-10"
                placeholder="Confirm new password"
                autoComplete="new-password"
              />
              <button
                type="button"
                onClick={() => setShowConfirm(!showConfirm)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showConfirm ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* Password Requirements */}
          <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
            <p className="text-sm font-medium text-gray-900 mb-2">Password Requirements</p>
            <ul className="text-xs text-gray-600 space-y-1">
              <li className={`flex items-center ${form.new_password.length >= 8 ? 'text-emerald-600' : ''}`}>
                {form.new_password.length >= 8 ? (
                  <CheckCircle className="h-3 w-3 mr-2 flex-shrink-0" />
                ) : (
                  <div className="h-3 w-3 rounded-full border border-gray-400 mr-2 flex-shrink-0"></div>
                )}
                At least 8 characters long
              </li>
              <li className={`flex items-center ${/[A-Z]/.test(form.new_password) ? 'text-emerald-600' : ''}`}>
                {/[A-Z]/.test(form.new_password) ? (
                  <CheckCircle className="h-3 w-3 mr-2 flex-shrink-0" />
                ) : (
                  <div className="h-3 w-3 rounded-full border border-gray-400 mr-2 flex-shrink-0"></div>
                )}
                Contains uppercase letter
              </li>
              <li className={`flex items-center ${/[a-z]/.test(form.new_password) ? 'text-emerald-600' : ''}`}>
                {/[a-z]/.test(form.new_password) ? (
                  <CheckCircle className="h-3 w-3 mr-2 flex-shrink-0" />
                ) : (
                  <div className="h-3 w-3 rounded-full border border-gray-400 mr-2 flex-shrink-0"></div>
                )}
                Contains lowercase letter
              </li>
              <li className={`flex items-center ${/\d/.test(form.new_password) ? 'text-emerald-600' : ''}`}>
                {/\d/.test(form.new_password) ? (
                  <CheckCircle className="h-3 w-3 mr-2 flex-shrink-0" />
                ) : (
                  <div className="h-3 w-3 rounded-full border border-gray-400 mr-2 flex-shrink-0"></div>
                )}
                Contains number
              </li>
            </ul>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium disabled:opacity-50 transition-colors flex items-center justify-center gap-2 mt-4"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Changing Password...
              </>
            ) : (
              "Change Password"
            )}
          </button>
        </form>

        {/* Security Tips */}
        <div className="mt-8 pt-6 border-t border-gray-200">
          <p className="text-sm font-medium text-gray-900 mb-2">Security Tips</p>
          <ul className="text-xs text-gray-600 space-y-1">
            <li>• Use a unique password that you don't use elsewhere</li>
            <li>• Consider using a password manager</li>
            <li>• Update your password regularly</li>
            <li>• Never share your password with anyone</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default OrganizerSettings