import {
  Navigate,
  Route,
  BrowserRouter as Router,
  Routes,
} from "react-router-dom";
import HomePageLayout from "./components/layout/HomePageLayout";
import InnerLayoutStyle1 from "./components/layout/InnerLayoutStyle1";
import InnerLayoutStyle2 from "./components/layout/InnerLayoutStyle2";
import InnerLayoutStyle3 from "./components/layout/InnerLayoutStyle3";
import { useAppSelector } from "./redux/hooks";

import ResetPasswordMailPage from "./pages/auth/ResetPasswordPage";

import { QueryClient, QueryClientProvider } from "react-query";
import ForgetPasswordPage from "./pages/auth/ForgetPasswordPage";
import LoginPage from "./pages/auth/LoginPage";
import RegistrationPage from "./pages/auth/RegistrationPage";
import ResetPasswordPage from "./pages/auth/ResetPasswordPage";
import DashboardPage from "./pages/DashboardPage";
import ImageFilePage from "./pages/imageFiles/ImageFilePage";
import MultipleFileUploadPage from "./pages/imageFiles/MultipleFileUploadPage";
import ShowConvertedFilePage from "./pages/imageFiles/ShowConvertedFilePage";
import CreatePermissionPage from "./pages/permissions/createPermissionPage";
import EditPermissionPage from "./pages/permissions/editPermissionPage";
import PermissionPage from "./pages/permissions/permissionPage";
import EditProfilePage from "./pages/profile/EditProfilePage";
import ProfilePage from "./pages/profile/profilePage";
import CreateRolePage from "./pages/roles/CreateRolePage";
import EditRolePage from "./pages/roles/EditRolePage";
import RolePage from "./pages/roles/RolePage";
import CreateSubscriptionPlanPage from "./pages/subscriptionPlans/CreateSubscriptionPlanPage";
import CustomerPlanPage from "./pages/subscriptionPlans/CustomerPlanPage";
import EditSubscriptionPlanPage from "./pages/subscriptionPlans/EditSubscriptionPlanPage";
import PaymentPageModal from "./pages/subscriptionPlans/PaymentPage";
import SubscriptionPlanPage from "./pages/subscriptionPlans/SubscriptionPlanPage";
import AddNewUserPage from "./pages/users/AddUser";
import EditUserPage from "./pages/users/EditUser";
import UserPage from "./pages/users/UserPage";
import PasswordPage from "./pages/vrrifyEmailPage/PasswordPage";
import VerifyEPage from "./pages/vrrifyEmailPage/VerifyEPage";
import PaymentHistoryPage from "./pages/paymentHistory/paymentHistoryPage";
import PrivateRoute from "./components/utils/PrivateRoute";
import PageNotExist from "./pages/PageNotExist";
import CreateFeedBackPage from "./pages/feedBack/CreateFeedBackPage";
import EditFeedBackPage from "./pages/feedBack/EditFeedBackPage";
import FeedBackPage from "./pages/feedBack/FeedBackPage";
import ConverterAccessPage from "./pages/converterAccess/ConverterAccessPage";
// import FeedBackPage from "./pages/feedBack/FeedBackPage";
const queryClient = new QueryClient();

function App() {
  const activeLayout = useAppSelector((state) => state.layout.isLayout);
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/forget-password" element={<ForgetPasswordPage />} />
          <Route path="/unauthorize" element={<PageNotExist />} />

          <Route element={<PrivateRoute><HomePageLayout /></PrivateRoute>}>
            <Route
              element={
                activeLayout === "style-1" ? (
                  <InnerLayoutStyle1 />
                ) : activeLayout === "style-2" ? (
                  <InnerLayoutStyle2 />
                ) : activeLayout === "style-3" ? (
                  <InnerLayoutStyle3 />
                ) : (
                  <></>
                )
              }
            >
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/users" element={<UserPage />} />
              <Route path="/add-user" element={<AddNewUserPage />} />
              <Route path="/edit-user" element={<EditUserPage />} />

              <Route path="/profile" element={<ProfilePage />} />
              <Route path="/edit-profile" element={<EditProfilePage />} />

              <Route path="/roles" element={<RolePage />} />
              <Route path="/create-role" element={<CreateRolePage />} />
              <Route path="/edit-role" element={<EditRolePage />} />

              <Route path="/permissions" element={<PermissionPage />} />
              <Route
                path="/create-permission"
                element={<CreatePermissionPage />}
              />
              <Route path="/edit-permission" element={<EditPermissionPage />} />

              <Route
                path="/subscription-plans"
                element={<SubscriptionPlanPage />}
              />
              <Route
                path="/create-subscription-plan"
                element={<CreateSubscriptionPlanPage />}
              />
              <Route
                path="/edit-subscription-plan"
                element={<EditSubscriptionPlanPage />}
              />

              <Route path="/sub-plan" element={<CustomerPlanPage />} />

              <Route path="/payment" element={<PaymentPageModal />} />

              <Route path="/feedback" element={<FeedBackPage />} />
              <Route path="/create-feedback" element={<CreateFeedBackPage />} />
              <Route path="/edit-feedback" element={<EditFeedBackPage />} />

              <Route path="/converter-access" element={<ConverterAccessPage />} />



              <Route path="/image-files/:type" element={<ImageFilePage />} />
              <Route
                path="/multiple-files"
                element={<MultipleFileUploadPage />}
              />
              <Route
                path="/converted-file"
                element={<ShowConvertedFilePage />}
              />

              <Route path="/payment-history" element={<PaymentHistoryPage />} />

            </Route>


          </Route>

          <Route
            path="/reset-password-mail"
            element={<ResetPasswordMailPage />}
          />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />

          <Route path="/registration" element={<RegistrationPage />} />

          {/* <Route path="/verify-email" element={<VerifyEmailPage />} /> */}

          <Route path="/verify-email" element={<VerifyEPage />} />

          {/* <Route path="/create-password" element={<CreatePasswordPage />} /> */}

          <Route path="/create-password" element={<PasswordPage />} />


        </Routes>
      </Router>
    </QueryClientProvider>
  );
}

export default App;
