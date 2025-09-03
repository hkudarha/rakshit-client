import React from "react";
import { Route, Routes } from "react-router-dom";
import { Routers } from "./constants/Routes";
import LandingPage from "./Website/LandingPage";
import Layout from "./layout/Layout";
import DashboardPage from "./UserPanel/pages/Dashboard/DashboardPage";
import WalletPage from "./UserPanel/pages/Wallet/WalletPage";
import PayoutPage from "./UserPanel/pages/Payout/PayoutPage";
import E_pinPage from "./UserPanel/pages/E-pin/E_pinPage";
import Login from "./UserPanel/pages/Login/Login";
import Register from "./UserPanel/pages/Register/Register";
import ReferralMembers from "./UserPanel/pages/ReferralMembers/ReferralMembers";
import ProductDetailsPage from "./Website/ProductDetailsPage";
import ProtectedRoute from "./utils/ProtectedRoute";
import ScrollToTop from "./Component/ScrollToTop ";
import CartPage from "./Website/CartPage";
import OrderHistory from "./UserPanel/pages/OrderHistory/OrderHIstory";
import CheckoutPage from "./Website/CheckoutPage";
import CouponPage from "./UserPanel/pages/Coupon/CouponPage";
import Aboutus from "./Website/Aboutus";
import FranchiseLogin from "./Franchise/login/FranchiseLogin";
import FranchiseRegistration from "./Franchise/login/FranchiseRegistration";
import { MyProfile } from "./UserPanel/pages/Myprofile/MyProfile";
import { Account } from "./UserPanel/pages/Myprofile/Account";
import ReferEarn from "./UserPanel/pages/ReferAndEarn/ReferEarn";
import { DirectTeam } from "./UserPanel/pages/MyDownline/DirectTeam";
import RightTeam  from "./UserPanel/pages/MyDownline/RightTeam";
import { Kyc } from "./UserPanel/pages/Kyc/Kyc";
import TransferFund from "./UserPanel/pages/Funds/TransferFund";
import { FundRequest } from "./UserPanel/pages/Funds/FundRequest";
import { FundConvert } from "./UserPanel/pages/Funds/FundConvert"
import TransferFundHistory from "./UserPanel/pages/Funds/TransferFundHistory";
import { FundRequestHistory } from "./UserPanel/pages/Funds/FundRequestHistory";
import { FundConvertHistory } from "./UserPanel/pages/Funds/FundConvertHistory";
import LeftTeam from "./UserPanel/pages/MyDownline/LeftTeam";
import Products from "./FranchisePanel/DashbaordPage/Products";
import { useSelector } from "react-redux";
import MainLayout from "./Mainlayout/MainLayout";
import ContactUs from "./Website/ContactUs";
import Services from "./Website/Services";

const RouterPages = () => {
    const user = useSelector((state) => state.user.user);
  const role = user?.role || null;

  console.log(user, "fjgshdfuasfdguy")

    return (
        <>
            <ScrollToTop />
            <Routes>
                {/* Public Routes */}
                <Route path={Routers.webiste} element={<MainLayout inner={<LandingPage />} />} />
                <Route path={Routers.Login} element={<Login />} />
                <Route path={Routers.Register} element={<Register />} />
                <Route path={Routers.About} element={<MainLayout inner={<Aboutus />} />} />
                <Route path={Routers.Contact} element={<MainLayout inner={<ContactUs />} />} />
                <Route path={Routers.Services} element={<MainLayout inner={<Services />} />} />
                <Route path={Routers.ProductDetails} element={<ProductDetailsPage />} />
                <Route path={Routers.Cart} element={<CartPage />} />
                <Route path={Routers.Checkout} element={<CheckoutPage />} />
                <Route path={Routers.FranchiseLogin} element={<FranchiseLogin />}
                />
                <Route path={Routers.FranchiseRegistration} element={<FranchiseRegistration />}
                />

                {/* ✅ User Panel Routes */}
                {role === "user" && (
                    <Route
                        path={Routers.UserPanel}
                        element={
                            <ProtectedRoute>
                                <Layout />
                            </ProtectedRoute>
                        }
                    >
                        <Route index element={<DashboardPage />} />
                        <Route path={Routers.Wallet} element={<WalletPage />} />
                        <Route path={Routers.Payout} element={<PayoutPage />} />
                        <Route path={Routers.Epin} element={<E_pinPage />} />
                        {/* <Route path={Routers.Member} element={<ReferralMembers />} /> */}
                        <Route path={Routers.OrderHistory} element={<OrderHistory />} />
                        <Route path={Routers.MyProfile} element={<MyProfile />} />
                        <Route path={Routers.Account} element={<Account />} />
                        <Route path={Routers.ReferEarn} element={<ReferEarn />} />
                        <Route path={Routers.Direct} element={<DirectTeam />} />
                        <Route path={Routers.RightTeam} element={<RightTeam />} />
                        <Route path={Routers.LeftTeam} element={<LeftTeam />} />
                        <Route path={Routers.Kyc} element={<Kyc />} />
                        <Route path={Routers.TransferFund} element={<TransferFund />} />
                        <Route path={Routers.FundRequest} element={<FundRequest />} />
                        <Route path={Routers.FundConvert} element={<FundConvert />} />
                        <Route
                            path={Routers.TransferFundHistory}
                            element={<TransferFundHistory />}
                        />
                        <Route
                            path={Routers.FundRequestHistory}
                            element={<FundRequestHistory />}
                        />
                        <Route
                            path={Routers.FundConvertHistory}
                            element={<FundConvertHistory />}
                        />
                    </Route>
                )}

                {/* ✅ Franchise Panel Routes */}
                {role === "franchise" && (
                    <>
                        <Route
                            path={Routers.FranchisePanel}
                            element={
                                <ProtectedRoute>
                                    <Layout />
                                </ProtectedRoute>
                            }
                        ></Route>

                        <Route path={Routers.Products} element={<Products />} />

                    </>
                )}
            </Routes>
        </>
    );
};

export default RouterPages;
