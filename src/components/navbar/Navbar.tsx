// // // import Badge from "@component/badge/Badge";
// // // import Box from "@component/Box";
// // // import Card from "@component/Card";
// // import Grid from "@component/grid/Grid";
// // // import MenuItem from "@component/MenuItem";
// // // import navbarNavigations from "@data/navbarNavigations";
// // import React from "react";
// // import { useDispatch } from "react-redux";
// // import { toast } from "react-toastify";
// // import { useAppSelector } from "@redux/hooks";
// // import { logoutAction } from "@redux/reducers/authReducer";
// // // import { color } from "styled-system";
// // import Button from "../buttons/Button";
// // import Categories from "../categories/Categories";
// // import Container from "../Container";
// // import FlexBox from "../FlexBox";
// // import Icon from "../icon/Icon";
// // // import NavLink from "../nav-link/NavLink";
// // import Typography from "../Typography";
// // import { StyledNavbar } from "./NavbarStyle";

// // export interface NavbarProps {
// //   navListOpen?: boolean;
// // }

// // const Navbar: React.FC<NavbarProps> = ({ navListOpen }) => {
// //   const isLoggedIn = useAppSelector((state: any) => state.auth.isLoggedIn);
// //   const dispatch = useDispatch();
// //   const logoutHandler = () => {
// //     dispatch(logoutAction());

// //     toast(`Logout successful!`, {
// //       position: "top-right",
// //       autoClose: 5000,
// //       hideProgressBar: false,
// //       closeOnClick: true,
// //       pauseOnHover: true,
// //       draggable: true,
// //       progress: undefined,
// //     });
// //   };

// //   return (
// //     <>
// //       <StyledNavbar>
// //         <Container
// //           display="flex"
// //           justifyContent="space-between"
// //           alignItems="left"
// //           height="100%"
// //         >
// //           <Categories open={navListOpen}>
// //             <Button
// //               width="400px"
// //               height="400px"
// //               bg="#F73F00"
// //               pr="145px"
// //               variant="text"
// //               // color="white"
// //             >
// //               <Typography style={{ fontSize: "18px" }} color="#FFFFFF">
// //                 ☰
// //               </Typography>

// //               <Typography
// //                 fontWeight="600"
// //                 textAlign="left"
// //                 flex="1 1 0"
// //                 ml="10px"
// //                 color="white"
// //                 fontSize="16px"
// //               >
// //                 Categories
// //               </Typography>
// //               {/* <Icon className="dropdown-icon" variant="small">
// //               chevron-right
// //             </Icon> */}
// //             </Button>
// //           </Categories>
// //           <Typography className="gamingButton">
// //             <a href="/gaming">
// //               <div
// //                 className="button-link"
// //                 style={{
// //                   display: "flex",
// //                   alignItems: "center",
// //                   padding: "0.6rem 1.5rem",
// //                   marginBottom: "1.25rem",
// //                   color: "#fcfcfc",
// //                   borderRadius: "5px",
// //                   background: "rgb(30, 153, 248)",
// //                 }}
// //               >
// //                 Gaming
// //               </div>
// //             </a>
// //           </Typography>

// //           <div className="desktop-nav">
// //             <Grid container spacing={6}>
// //               <Grid lg={1.71} md={1.71} sm={1.71} xs={1.71}>
// //                 <FlexBox mt="1.25rem" mr="0.85rem">
// //                   <a href="/b2b-sales">B2B Sales</a>
// //                 </FlexBox>
// //               </Grid>
// //               <Grid lg={1.71} md={1.71} sm={1.71} xs={1.71}>
// //                 <FlexBox mt="1.25rem" mr="0.85rem">
// //                   <a href="/corporate">Corporate</a>
// //                 </FlexBox>
// //               </Grid>

// //               <Grid lg={1.71} md={1.71} sm={1.71} xs={1.71}>
// //                 <FlexBox mt="1.25rem" mr="0.85rem">
// //                   <a href="/product-offer">Best Deals</a>
// //                 </FlexBox>
// //               </Grid>

// //               <Grid lg={1.71} md={1.71} sm={1.71} xs={1.71}>
// //                 <FlexBox mt="1.25rem" mr="0.85rem">
// //                   <a href="/brands">Brands</a>
// //                 </FlexBox>
// //               </Grid>
// //               <Grid lg={1.71} md={1.71} sm={1.71} xs={1.71}>
// //                 <FlexBox mt="1.25rem" mr="0.85rem">
// //                   <a href="/blogs"> Blog</a>
// //                 </FlexBox>
// //               </Grid>
// //               {/* <Grid lg={1.71} md={1.71} sm={1.71} xs={1.71}>
// //                 <FlexBox fontWeight="bold" mt="1.25rem" mr="0.85rem">
// //                   <a href="#">Career</a>
// //                 </FlexBox>
// //               </Grid> */}
// //               <Grid lg={1.71} md={1.71} sm={1.71} xs={1.71}>
// //                 <FlexBox mt="1.25rem" mr="0.85rem">
// //                   <a href="/contact-us">Contact Us</a>
// //                 </FlexBox>
// //               </Grid>
// //             </Grid>
// //           </div>

// //           <FlexBox>
// //             {/* <Icon style={{
// //                 marginRight: "5px",
// //                 marginBottom: "8px",
// //                 height:"18px",
// //                 color: "white",
// //               }}>loginuser</Icon> */}
// //             {!isLoggedIn ? (
// //               <a href="/login">
// //                 <Button
// //                   className="button-link"
// //                   variant="contained"
// //                   p="1rem 1rem"
// //                   mb="1.25rem"
// //                   bg="rgb(15, 69, 105)"
// //                   mx="10px"
// //                 >
// //                   <img
// //                     src="/assets/images/login.png"
// //                     height="18px"
// //                     style={{
// //                       marginRight: "5px",
// //                     }}
// //                   />
// //                   <a
// //                     href="/login"
// //                     style={{
// //                       fontSize: "12px",
// //                       fontWeight: "500",
// //                       color: "#fcfcfc",
// //                     }}
// //                   >
// //                     Login
// //                   </a>
// //                 </Button>
// //               </a>
// //             ) : (
// //               <a onClick={logoutHandler}>
// //                 <Button
// //                   className="button-link"
// //                   variant="contained"
// //                   p="1rem 0.78rem"
// //                   mb="1.25rem"
// //                   bg="rgb(15, 69, 105)"
// //                   mx="10px"
// //                 >
// //                   <img
// //                     src="/assets/images/login.png"
// //                     height="18px"
// //                     style={{
// //                       marginRight: "5px",
// //                     }}
// //                   />

// //                   <a
// //                     style={{
// //                       fontSize: "12px",
// //                       fontWeight: "500",
// //                       color: "#fcfcfc",
// //                     }}
// //                   >
// //                     Logout
// //                   </a>
// //                 </Button>
// //               </a>
// //             )}

// //             <a href="/pc-builder">
// //               <Button
// //                 className="button-link"
// //                 style={{
// //                   display: "flex",
// //                   justifyContent: "space-between",
// //                   alignItems: "center",
// //                   padding: "1rem .85rem",
// //                   marginBottom: "1.25rem",

// //                   borderRadius: "5px",
// //                   background: "rgb(247, 63, 0)",
// //                 }}
// //               >
// //                 {/* <img
// //               src="/assets/images/PCbuild.png"
// //               height="18px"

// //             /> */}
// //                 <Icon
// //                   style={{
// //                     marginRight: "5px",
// //                     marginBottom: "8px",
// //                     height: "18px",
// //                     color: "white",
// //                   }}
// //                 >
// //                   PCbuild
// //                 </Icon>
// //                 <a
// //                   href="/pc-builder"
// //                   style={{
// //                     fontSize: "12px",
// //                     fontWeight: "500",
// //                     color: "#fcfcfc",
// //                   }}
// //                 >
// //                   Gaming PC Builder
// //                 </a>
// //               </Button>
// //             </a>
// //           </FlexBox>
// //         </Container>
// //       </StyledNavbar>
// //     </>
// //   );
// // };

// // export default Navbar;

// import { FC, useEffect, useState } from "react";
// import Box from "../Box";
// import Card from "../Card";
// import Badge from "../new-home-page/badge";
// import Icon from "../icon/Icon";
// import FlexBox from "../FlexBox";
// import NavLink from "../new-home-page/nav-link";
// import MenuItem from "../MenuItem";
// import { Button } from "../new-home-page/buttons";
// import Container from "../Container";
// import Typography, { Span } from "../Typography";
// import Categories from "../categories/Categories";
// import StyledNavbar from "./styles";
// import navbarNavigations from "@data/navbarNavigations";
// import Link from "next/link";
// import { useDispatch } from "react-redux";
// import { useRouter } from "next/router";
// import { logoutAction } from "@redux/reducers/authReducer";


// interface Nav {
//   url: string;
//   child: Nav[];
//   title: string;
//   badge: string;
//   extLink?: boolean;
// }

// type NavbarProps = { navListOpen?: boolean };

// const Navbar: FC<NavbarProps> = ({ navListOpen }) => {
//   const dispatch = useDispatch();
//   const router = useRouter();
//   const [userInfo, setUserInfo] = useState(null);

//   useEffect(() => {
//     // Retrieve user data from localStorage
//     const storedUserInfo = localStorage.getItem("userInfo");
//     if (storedUserInfo) {
//       setUserInfo(JSON.parse(storedUserInfo));
//     }
//   }, []);

//   const handleLogout = () => {
//     dispatch(logoutAction()); // Dispatch action here
//     // Clear user data and redirect to login
//     localStorage.removeItem("userInfo");
//     setUserInfo(null); // Update state to clear user information
//     router.push("/login"); // Redirect to login page
//   };

//   const navItems = [
//     { title: "ABOUT US", url: "/about", badge: null },
//     { title: "CORPORATE", url: "/corporate", badge: null },
//     { title: "BRANDS", url: "/brands", badge: null },
//   ];

//   const renderNestedNav = (list: any[], isRoot = false) => {
//     return list?.map((nav: Nav) => {
//       if (isRoot) {
//         if (nav.url && nav.extLink) {
//           return (
//               <NavLink
//                   className="nav-link"
//                   href={nav.url}
//                   key={nav.title}
//                   target="_blank"
//                   rel="noopener noreferrer"
//               >
//                 {nav.badge ? (
//                     <Badge
//                         style={{ marginRight: "0px", fontWeight: "bold" }}
//                         title={nav.badge}
//                     >
//                       {nav.title}
//                     </Badge>
//                 ) : (
//                     <Span className="nav-link">{nav.title}</Span>
//                 )}
//               </NavLink>
//           );
//         } else if (nav.url) {
//           // Corrected: Only render this nav item, don't re-map navItems
//           const isActive = router.pathname === nav.url;

//           return (
//               <Link href={nav.url} key={nav.title}>
//                 <a
//                     className={`nav-link ${isActive ? "active" : ""}`}
//                     style={{ fontWeight: "bold", fontSize: "14px" }}
//                 >
//                   {nav.badge ? (
//                       <Badge
//                           style={{ marginRight: "0px", fontWeight: "bold" }}
//                           title={nav.badge}
//                       >
//                         {nav.title}
//                       </Badge>
//                   ) : (
//                       <Span color="white" style={{ fontWeight: "bold", fontSize: "14px" }}>{nav.title}</Span>
//                   )}
//                 </a>
//               </Link>
//           );
//         }
//         if (nav.child) {
//           return (
//               <FlexBox
//                   className="root"
//                   position="relative"
//                   flexDirection="column"
//                   alignItems="center"
//                   key={nav.title}
//               >
//                 {nav.badge ? (
//                     <Badge title={nav.badge}>{nav.title}</Badge>
//                 ) : (
//                     <Span className="nav-link">{nav.title}</Span>
//                 )}
//                 <Box className="root-child">
//                   <Card
//                       borderRadius={8}
//                       mt="1.25rem"
//                       py="0.5rem"
//                       boxShadow="large"
//                       minWidth="230px"
//                   >
//                     {renderNestedNav(nav.child)}
//                   </Card>
//                 </Box>
//               </FlexBox>
//           );
//         }
//       }
//     });
//   };


//   return (
//       <StyledNavbar>
//         <Container
//             height="100%"
//             display="flex"
//             alignItems="center"
//             justifyContent="space-between"
//         >
//           <Categories open={navListOpen}>
//             <Button width="278px" height="40px" bg="#F73F00" variant="text">
//               <Icon defaultcolor="#FFFFFF">categories</Icon>
//               <Typography
//                   ml="10px"
//                   flex="1 1 0"
//                   fontWeight="600"
//                   textAlign="left"
//                   color="white"
//               >
//                 Categories
//               </Typography>
//               <Icon
//                   className="dropdown-icon"
//                   defaultcolor="#FFFFFF"
//                   variant="small"
//               >
//                 chevron-right
//               </Icon>
//             </Button>
//           </Categories>

//           <FlexBox style={{ gap: 20 }}></FlexBox>

//           <FlexBox style={{ gap: 32 }} alignItems="center">
//             <Link href={"/gaming"}>
//               <button
//                   className={`gaming-button ${
//                       router.pathname === "/gaming" ? "active" : ""
//                   }`}
//               >
//                 <span style={{ textTransform: "uppercase", fontWeight: "bold" }}>
//                   Gaming
//                 </span>
//               </button>
//             </Link>
//             {renderNestedNav(navbarNavigations, true)}
//           </FlexBox>

//           <FlexBox style={{ gap: 20 }}>
//             {userInfo ? (
//                 /*<button onClick={handleLogout} className="logout-button">
//                   Logout
//                 </button>*/
//                 <button className="logout-button" onClick={handleLogout}>
//                   <span>Logout</span>
//                   <svg
//                       xmlns="http://www.w3.org/2000/svg"
//                       width="22"
//                       height="22"
//                       viewBox="0 0 22 22"
//                       fill="none"
//                       className="injected-svg"
//                   >
//                     <g clip-path="url(#clip0_45_1539)">
//                       <path
//                           d="M8.33221 10.8696C5.94146 10.8696 3.9964 8.92468 3.9964 6.53393C3.9964 4.14318 5.94146 2.19812 8.33221 2.19812C10.723 2.19812 12.668 4.14318 12.668 6.53393C12.668 8.92468 10.723 10.8696 8.33221 10.8696ZM8.33221 3.49885C6.65867 3.49885 5.29713 4.86023 5.29713 6.53393C5.29713 8.20747 6.65867 9.56885 8.33221 9.56885C10.0058 9.56885 11.3673 8.20747 11.3673 6.53393C11.3673 4.86023 10.0058 3.49885 8.33221 3.49885Z"
//                           fill="white"
//                       />
//                       <path
//                           d="M15.4862 20.4082H1.1782C0.819194 20.4082 0.527832 20.1169 0.527832 19.7579V16.7228C0.527832 14.4518 2.37572 12.6039 4.64675 12.6039H12.0176C14.2887 12.6039 16.1366 14.4518 16.1366 16.7228V19.7579C16.1366 20.1169 15.8452 20.4082 15.4862 20.4082ZM1.82856 19.1075H14.8358V16.7228C14.8358 15.169 13.5715 13.9046 12.0176 13.9046H4.64675C3.09293 13.9046 1.82856 15.169 1.82856 16.7228V19.1075Z"
//                           fill="white"
//                       />
//                       <path
//                           d="M20.6891 11.0862H13.3183C12.9593 11.0862 12.668 10.7949 12.668 10.4359C12.668 10.0769 12.9593 9.78552 13.3183 9.78552H20.6891C21.0481 9.78552 21.3394 10.0769 21.3394 10.4359C21.3394 10.7949 21.0481 11.0862 20.6891 11.0862Z"
//                           fill="white"
//                       />
//                       <path
//                           d="M17.2206 14.5551C17.054 14.5551 16.8876 14.4917 16.7609 14.3644C16.5069 14.1102 16.5069 13.6983 16.7609 13.4443L19.77 10.4352L16.7609 7.42618C16.5069 7.17213 16.5069 6.76026 16.7609 6.50621C17.015 6.25216 17.4268 6.25216 17.681 6.50621L21.1496 9.97476C21.4036 10.2288 21.4036 10.6408 21.1496 10.8949L17.681 14.3634C17.5535 14.4917 17.387 14.5551 17.2206 14.5551Z"
//                           fill="white"
//                       />
//                     </g>
//                     <defs>
//                       <clipPath id="clip0_45_1539">
//                         <rect
//                             width="20.8123"
//                             height="20.8123"
//                             fill="white"
//                             transform="translate(0.527832 0.896851)"
//                         />
//                       </clipPath>
//                     </defs>
//                   </svg>
//                 </button>
//             ) : (
//                 <Link href={"/login"}>
//                   <button className="login-button">
//                     <svg
//                         xmlns="http://www.w3.org/2000/svg"
//                         width="22"
//                         height="22"
//                         viewBox="0 0 22 22"
//                         fill="none"
//                         className="injected-svg"
//                     >
//                       <g clip-path="url(#clip0_45_1539)">
//                         <path
//                             d="M8.33221 10.8696C5.94146 10.8696 3.9964 8.92468 3.9964 6.53393C3.9964 4.14318 5.94146 2.19812 8.33221 2.19812C10.723 2.19812 12.668 4.14318 12.668 6.53393C12.668 8.92468 10.723 10.8696 8.33221 10.8696ZM8.33221 3.49885C6.65867 3.49885 5.29713 4.86023 5.29713 6.53393C5.29713 8.20747 6.65867 9.56885 8.33221 9.56885C10.0058 9.56885 11.3673 8.20747 11.3673 6.53393C11.3673 4.86023 10.0058 3.49885 8.33221 3.49885Z"
//                             fill="white"
//                         />
//                         <path
//                             d="M15.4862 20.4082H1.1782C0.819194 20.4082 0.527832 20.1169 0.527832 19.7579V16.7228C0.527832 14.4518 2.37572 12.6039 4.64675 12.6039H12.0176C14.2887 12.6039 16.1366 14.4518 16.1366 16.7228V19.7579C16.1366 20.1169 15.8452 20.4082 15.4862 20.4082ZM1.82856 19.1075H14.8358V16.7228C14.8358 15.169 13.5715 13.9046 12.0176 13.9046H4.64675C3.09293 13.9046 1.82856 15.169 1.82856 16.7228V19.1075Z"
//                             fill="white"
//                         />
//                         <path
//                             d="M20.6891 11.0862H13.3183C12.9593 11.0862 12.668 10.7949 12.668 10.4359C12.668 10.0769 12.9593 9.78552 13.3183 9.78552H20.6891C21.0481 9.78552 21.3394 10.0769 21.3394 10.4359C21.3394 10.7949 21.0481 11.0862 20.6891 11.0862Z"
//                             fill="white"
//                         />
//                         <path
//                             d="M17.2206 14.5551C17.054 14.5551 16.8876 14.4917 16.7609 14.3644C16.5069 14.1102 16.5069 13.6983 16.7609 13.4443L19.77 10.4352L16.7609 7.42618C16.5069 7.17213 16.5069 6.76026 16.7609 6.50621C17.015 6.25216 17.4268 6.25216 17.681 6.50621L21.1496 9.97476C21.4036 10.2288 21.4036 10.6408 21.1496 10.8949L17.681 14.3634C17.5535 14.4917 17.387 14.5551 17.2206 14.5551Z"
//                             fill="white"
//                         />
//                       </g>
//                       <defs>
//                         <clipPath id="clip0_45_1539">
//                           <rect
//                               width="20.8123"
//                               height="20.8123"
//                               fill="white"
//                               transform="translate(0.527832 0.896851)"
//                           />
//                         </clipPath>
//                       </defs>
//                     </svg>

//                     <span>Login</span>
//                   </button>
//                 </Link>
//             )}
//             {/* <Link href={"/pc-builder"}>
//               <button className="gaming-pc-button">
//                 <svg
//                     xmlns="http://www.w3.org/2000/svg"
//                     xmlnsXlink="http://www.w3.org/1999/xlink"
//                     id="Group_939"
//                     data-name="Group 939"
//                     width="19.831"
//                     height="18.543"
//                     viewBox="0 0 19.831 18.543"
//                     className="injected-svg"
//                     data-src="/assets/images/icons/PCbuild.svg"
//                 >
//                   <defs>
//                     <clipPath id="clip-path-278">
//                       <rect
//                           id="Rectangle_1588"
//                           data-name="Rectangle 1588"
//                           width="19.831"
//                           height="18.543"
//                       ></rect>
//                     </clipPath>
//                   </defs>
//                   <g
//                       id="Group_938"
//                       data-name="Group 938"
//                       transform="translate(0 0)"
//                       clip-path="url(#clip-path-278)"
//                   >
//                     <path
//                         id="Path_2465-279"
//                         data-name="Path 2465"
//                         d="M93.7,6.929q0,2.944,0,5.887a.99.99,0,0,1-1.075,1.076q-1.891,0-3.783,0a.985.985,0,0,1-1.066-1.058q0-4.421,0-8.842c0-.962,0-1.923,0-2.884A1.006,1.006,0,0,1,88.894,0q1.832,0,3.665,0A1.015,1.015,0,0,1,93.7,1.137q0,2.9,0,5.792M90.712,3.32h0c.464,0,.928-.008,1.392,0,.212.005.318-.042.31-.284-.013-.4,0-.415-.3-.415-.92,0-1.841.006-2.761,0-.23,0-.32.077-.293.3a.611.611,0,0,1,0,.141c-.022.195.063.265.257.261.464-.009.928,0,1.392,0m.049.629H89.509c-.454,0-.447,0-.448.447,0,.181.059.253.245.252.945-.006,1.889-.007,2.834,0,.206,0,.294-.069.268-.274a.579.579,0,0,1,0-.141c.026-.213-.056-.3-.278-.288-.456.014-.913,0-1.37,0M90.746,1.3H89.353c-.282,0-.291.012-.291.344s0,.35.283.35c.881,0,1.763,0,2.644,0,.44,0,.433,0,.425-.447,0-.181-.065-.252-.251-.248-.472.009-.944,0-1.417,0m.694,7.645a.7.7,0,1,0-.705.7.694.694,0,0,0,.705-.7m-.7,2.391a.407.407,0,0,0,.4-.41.41.41,0,1,0-.4.41"
//                         transform="translate(-73.868 0)"
//                     ></path>
//                     <path
//                         id="Path_2466-280"
//                         data-name="Path 2466"
//                         d="M7.868,26.67a.475.475,0,0,0,.378.454c.34.094.687.162,1.034.228a.356.356,0,0,1,.261.549.408.408,0,0,1-.291.094C8,28,6.744,28,5.492,28c-.512,0-1.024,0-1.536,0-.166,0-.294-.021-.3-.235-.01-.308.021-.358.26-.4.347-.065.7-.129,1.036-.222a.49.49,0,0,0,.406-.439c-.1-.009-.2-.026-.3-.026-1.3,0-2.6.005-3.9-.009a1.512,1.512,0,0,1-.675-.153.9.9,0,0,1-.467-.847q0-3.912,0-7.823a.992.992,0,0,1,1.12-1.079q4.219,0,8.438,0c.859,0,1.718-.006,2.576,0a.984.984,0,0,1,1.069,1.058q.006,3.864,0,7.729a1.084,1.084,0,0,1-.25.789,1.059,1.059,0,0,1-.826.336c-1.292,0-2.584,0-3.876,0h-.4M6.616,18.052q-2.446,0-4.891,0c-.424,0-.425,0-.425.418q0,2.918,0,5.836c0,.407,0,.412.4.412q4.974,0,9.948,0c.2,0,.281-.076.281-.279q-.007-3.06,0-6.12c0-.206-.082-.274-.283-.274-1.678,0-3.355,0-5.033,0m.41,7.645a.412.412,0,0,0-.426-.411.4.4,0,0,0-.39.393.408.408,0,1,0,.816.019"
//                         transform="translate(-0.01 -14.104)"
//                     ></path>
//                     <path
//                         id="Path_2467-281"
//                         data-name="Path 2467"
//                         d="M6.609,96.273h5.864a.644.644,0,0,1,.736.72c0,.615,0,1.229,0,1.844a.658.658,0,0,1-.717.725q-5.828,0-11.656-.007a1.078,1.078,0,0,1-.608-.183.708.708,0,0,1-.214-.491C-.009,98.244,0,97.6.007,96.967A.624.624,0,0,1,.7,96.278q2.955,0,5.911,0Zm-.648,1.963H4.379c-.465,0-.459,0-.441.471.006.165.075.219.231.219q1.782,0,3.565,0c.167,0,.227-.074.218-.23a.991.991,0,0,1,0-.165c.023-.218-.054-.308-.29-.3-.566.015-1.133,0-1.7,0M7.927,97.6h.236c.47,0,.463,0,.45-.465,0-.178-.08-.234-.245-.229-.22.006-.44,0-.66,0-.484,0-.484,0-.456.482,0,.016-.005.038,0,.046.057.057.112.15.178.16a3.462,3.462,0,0,0,.494.007m1.32.639v-.005c-.071,0-.141,0-.212,0-.489-.007-.5,0-.462.5.01.139.065.2.2.2.259,0,.518,0,.777,0,.386,0,.386,0,.383-.393,0-.023,0-.047,0-.071.011-.157-.053-.234-.219-.225s-.314,0-.471,0m-7.928-.006v0H1.083c-.489,0-.508.015-.445.5a.266.266,0,0,0,.18.178,6.806,6.806,0,0,0,.706.011c.492,0,.523-.034.456-.523a.25.25,0,0,0-.168-.163,3.44,3.44,0,0,0-.494-.008m1.335-.972c0-.357,0-.357-.37-.355-.332,0-.332,0-.329.4,0,.3,0,.3.381.3.312,0,.321-.01.319-.341m9.231-.016c0,.356,0,.356.345.357s.354-.007.355-.3c0-.39,0-.39-.311-.391-.388,0-.388,0-.389.338M10.9,97.6c.364,0,.364,0,.364-.367,0-.329,0-.329-.375-.329-.318,0-.326.008-.325.332,0,.365,0,.365.336.364m-1.325,0c.363,0,.363,0,.363-.364,0-.327,0-.331-.324-.331-.377,0-.377,0-.377.376,0,.315,0,.319.338.318M1.33,97.245c0-.341,0-.341-.362-.342-.33,0-.338.007-.338.319,0,.377,0,.377.323.377.377,0,.377,0,.376-.354M6.284,96.9c-.361,0-.361,0-.36.393,0,.3,0,.3.4.3.3,0,.3,0,.3-.4,0-.285-.009-.292-.342-.29m-1.327,0c-.344,0-.353,0-.357.273-.006.411,0,.417.309.422.388.006.388.006.391-.285,0-.406,0-.406-.343-.41m-1.343.7c.362,0,.362,0,.361-.389,0-.3,0-.3-.349-.3s-.348,0-.347.4c0,.292,0,.3.335.295m8.609,1.323c.364,0,.364,0,.363-.388,0-.3,0-.305-.4-.3-.3,0-.3,0-.3.374,0,.319,0,.319.336.318m-.962-.348c0-.342,0-.342-.433-.34-.269,0-.269,0-.267.38,0,.312,0,.313.418.31.277,0,.284-.011.282-.35m-7.945,0c0-.341,0-.341-.384-.341-.314,0-.319,0-.319.31,0,.379,0,.379.347.379s.356,0,.356-.348"
//                         transform="translate(0 -81.02)"
//                     ></path>
//                     <path
//                         id="Path_2468-282"
//                         data-name="Path 2468"
//                         d="M97.527,105.579l1.146.249c.127.027.162.1.138.225a1.7,1.7,0,0,1-.823,1.21.889.889,0,0,1-.925,0,1.663,1.663,0,0,1-.82-1.21c-.022-.121.009-.2.137-.225.383-.083.765-.168,1.147-.251"
//                         transform="translate(-80.989 -88.852)"
//                     ></path>
//                     <path
//                         id="Path_2469-283"
//                         data-name="Path 2469"
//                         d="M96.242,97.909a1.208,1.208,0,0,1,1.1-1.33v1.1l-1.1.233"
//                         transform="translate(-80.989 -81.278)"
//                     ></path>
//                     <path
//                         id="Path_2470-284"
//                         data-name="Path 2470"
//                         d="M105.549,97.684V96.589a1.215,1.215,0,0,1,1.1,1.328l-1.1-.234"
//                         transform="translate(-88.826 -81.286)"
//                     ></path>
//                   </g>
//                 </svg>

//                 <span>PC Builder</span>
//               </button>
//             </Link> */}
//           </FlexBox>
//         </Container>
//       </StyledNavbar>
//   );
// };

// export default Navbar;

import { FC, useEffect, useState, useRef } from "react";
import Box from "../Box";
import Icon from "../icon/Icon";
import FlexBox from "../FlexBox";
import { Button } from "../new-home-page/buttons";
import Container from "../Container";
import Typography, { Span } from "../Typography";
// import Categories from "../categories/Categories";
import StyledNavbar from "./styles";
import navbarNavigations from "@data/navbarNavigations";
import Link from "next/link";
import { useDispatch } from "react-redux";
import { useRouter } from "next/router";
import { logoutAction } from "@redux/reducers/authReducer";

// ─── Types ────────────────────────────────────────────────────────────────────

interface MegaMenuLink {
  title: string;
  url: string;
}

interface MegaMenuColumn {
  heading: string;
  links: MegaMenuLink[];
}

interface NavItem {
  title: string;
  url?: string;
  megaMenu?: MegaMenuColumn[];
  badge?: string;
  extLink?: boolean;
}

type NavbarProps = { navListOpen?: boolean };

// ─── MegaMenu Dropdown ────────────────────────────────────────────────────────

const MegaMenuDropdown: FC<{ columns: MegaMenuColumn[] }> = ({ columns,topOffset }) => {
  return (
    <Box
      style={{
        position: "fixed",
        top:`${topOffset}px`,          // ← the fix
        left: 0,
        right: 0,
        zIndex: 1200,
        backgroundColor: "#fff",
        boxShadow: "0 8px 24px rgba(0,0,0,0.12)",
        borderTop: "3px solid #F73F00",
      }}
    >
      <Container>
        <Box
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${columns.length}, 1fr)`,
            gap: "24px",
            padding: "24px 0",
          }}
        >
          {columns.map((col) => (
            <Box key={col.heading}>
              {/* Column Heading */}
              <Box
                style={{
                  fontSize: "13px",
                  fontWeight: "700",
                  color: "#F73F00",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px",
                  marginBottom: "12px",
                  paddingBottom: "8px",
                  borderBottom: "1px solid #f0f0f0",
                }}
              >
                {col.heading}
              </Box>

              {/* Links */}
              <Box
                component="ul"
                style={{ listStyle: "none", padding: 0, margin: 0 }}
              >
                {col.links.map((link) => (
                  <Box
                    component="li"
                    key={link.title}
                    style={{ marginBottom: "6px" }}
                  >
                    <Link href={link.url}>
                      <a
                        style={{
                          fontSize: "13px",
                          color: "#444",
                          textDecoration: "none",
                          display: "block",
                          padding: "3px 0",
                          transition: "color 0.15s ease",
                        }}
                        onMouseEnter={(e) => {
                          (e.currentTarget as HTMLAnchorElement).style.color =
                            "#F73F00";
                        }}
                        onMouseLeave={(e) => {
                          (e.currentTarget as HTMLAnchorElement).style.color =
                            "#444";
                        }}
                      >
                        {link.title}
                      </a>
                    </Link>
                  </Box>
                ))}
              </Box>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  );
};

// ─── Main Navbar ──────────────────────────────────────────────────────────────

const Navbar: FC<NavbarProps> = ({ navListOpen }) => {
  const dispatch = useDispatch();
  const router = useRouter();
  const [userInfo, setUserInfo] = useState(null);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const navbarRef = useRef<HTMLDivElement>(null);
const [navbarBottom, setNavbarBottom] = useState(0);

useEffect(() => {
  const updateOffset = () => {
    if (navbarRef.current) {
      setNavbarBottom(navbarRef.current.getBoundingClientRect().bottom);
    }
  };
  updateOffset();
  window.addEventListener("resize", updateOffset);
  window.addEventListener("scroll", updateOffset, { passive: true });
  return () => {
    window.removeEventListener("resize", updateOffset);
    window.removeEventListener("scroll", updateOffset);
  };
}, []);

  useEffect(() => {
    const storedUserInfo = localStorage.getItem("userInfo");
    if (storedUserInfo) {
      setUserInfo(JSON.parse(storedUserInfo));
    }
  }, []);

  // Close mega menu when route changes
  useEffect(() => {
    setActiveMenu(null);
  }, [router.pathname]);

  const handleLogout = () => {
    dispatch(logoutAction());
    localStorage.removeItem("userInfo");
    setUserInfo(null);
    router.push("/login");
  };

  // Delay closing so user can move mouse into the dropdown
  const handleMouseEnter = (title: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setActiveMenu(title);
  };

  const handleMouseLeave = () => {
    closeTimer.current = setTimeout(() => {
      setActiveMenu(null);
    }, 120);
  };

  const handleDropdownMouseEnter = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };

  return (
    <>
<StyledNavbar ref={navbarRef}>        
  <Container
          height="100%"
          display="flex"
          alignItems="center"
          justifyContent="space-between"
        >
          {/* Fixed-width slot (keeps the menu aligned as in the committed layout); Gaming sits at its right edge, next to the first menu item */}
          <Box
            style={{
              width: "278px",
              flex: "0 0 278px",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-end",
            }}
          >
            <Link href="/gaming">
              <a
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "0 12px",
                  height: "100%",
                  fontSize: "16px",
                  fontWeight: "600",
                  color: router.pathname === "/gaming" ? "#F73F00" : "#fff",
                  textDecoration: "none",
                  whiteSpace: "nowrap",
                  borderBottom:
                    router.pathname === "/gaming"
                      ? "2px solid #F73F00"
                      : "2px solid transparent",
                  transition: "color 0.15s ease",
                }}
              >
                Gaming
              </a>
            </Link>
          </Box>

          {/* Nav Items */}
          <FlexBox style={{ gap: 4 }} alignItems="center">
            {(navbarNavigations as NavItem[]).map((nav) => {
              const hasMega = nav.megaMenu && nav.megaMenu.length > 0;
              const isActive =
                activeMenu === nav.title ||
                (nav.url && router.pathname === nav.url);

              return (
                <Box
                  key={nav.title}
                  position="relative"
                  onMouseEnter={() => hasMega && handleMouseEnter(nav.title)}
                  onMouseLeave={() => hasMega && handleMouseLeave()}
                  style={{ height: "100%", display: "flex", alignItems: "center" }}
                >
                  {/* Nav button — link if has url, plain span if mega menu */}
                  {nav.url ? (
                    <Link href={nav.url}>
                      <a
                        style={{
                          display: "flex",
                          alignItems: "center",
                          padding: "0 12px",
                          height: "100%",
                          fontSize: "14px",
                          fontWeight: "600",
                          color: isActive ? "#F73F00" : "#fff",
                          textDecoration: "none",
                          whiteSpace: "nowrap",
                          borderBottom: isActive
                            ? "2px solid #F73F00"
                            : "2px solid transparent",
                          transition: "color 0.15s ease",
                        }}
                      >
                        {nav.title}
                      </a>
                    </Link>
                  ) : (
                    <Box
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "4px",
                        padding: "0 12px",
                        height: "100%",
                        fontSize: "14px",
                        fontWeight: "600",
                        color: isActive ? "#F73F00" : "#fff",
                        cursor: "pointer",
                        whiteSpace: "nowrap",
                        borderBottom: isActive
                          ? "2px solid #F73F00"
                          : "2px solid transparent",
                        userSelect: "none",
                      }}
                    >
                      {nav.title}
                      {hasMega && (
                        <svg
                          width="10"
                          height="6"
                          viewBox="0 0 10 6"
                          fill="none"
                          style={{
                            transition: "transform 0.2s ease",
                            transform:
                              activeMenu === nav.title
                                ? "rotate(180deg)"
                                : "rotate(0deg)",
                          }}
                        >
                          <path
                            d="M1 1L5 5L9 1"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      )}
                    </Box>
                  )}
                </Box>
              );
            })}
          </FlexBox>

          {/* Right side: Login / Logout + PC Builder */}
          <FlexBox style={{ gap: 20 }}>
            {userInfo ? (
              <button className="logout-button" onClick={handleLogout}>
                <span>Logout</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="22"
                  height="22"
                  viewBox="0 0 22 22"
                  fill="none"
                >
                  <g clipPath="url(#clip0_45_1539)">
                    <path
                      d="M8.33221 10.8696C5.94146 10.8696 3.9964 8.92468 3.9964 6.53393C3.9964 4.14318 5.94146 2.19812 8.33221 2.19812C10.723 2.19812 12.668 4.14318 12.668 6.53393C12.668 8.92468 10.723 10.8696 8.33221 10.8696ZM8.33221 3.49885C6.65867 3.49885 5.29713 4.86023 5.29713 6.53393C5.29713 8.20747 6.65867 9.56885 8.33221 9.56885C10.0058 9.56885 11.3673 8.20747 11.3673 6.53393C11.3673 4.86023 10.0058 3.49885 8.33221 3.49885Z"
                      fill="white"
                    />
                    <path
                      d="M15.4862 20.4082H1.1782C0.819194 20.4082 0.527832 20.1169 0.527832 19.7579V16.7228C0.527832 14.4518 2.37572 12.6039 4.64675 12.6039H12.0176C14.2887 12.6039 16.1366 14.4518 16.1366 16.7228V19.7579C16.1366 20.1169 15.8452 20.4082 15.4862 20.4082ZM1.82856 19.1075H14.8358V16.7228C14.8358 15.169 13.5715 13.9046 12.0176 13.9046H4.64675C3.09293 13.9046 1.82856 15.169 1.82856 16.7228V19.1075Z"
                      fill="white"
                    />
                    <path
                      d="M20.6891 11.0862H13.3183C12.9593 11.0862 12.668 10.7949 12.668 10.4359C12.668 10.0769 12.9593 9.78552 13.3183 9.78552H20.6891C21.0481 9.78552 21.3394 10.0769 21.3394 10.4359C21.3394 10.7949 21.0481 11.0862 20.6891 11.0862Z"
                      fill="white"
                    />
                    <path
                      d="M17.2206 14.5551C17.054 14.5551 16.8876 14.4917 16.7609 14.3644C16.5069 14.1102 16.5069 13.6983 16.7609 13.4443L19.77 10.4352L16.7609 7.42618C16.5069 7.17213 16.5069 6.76026 16.7609 6.50621C17.015 6.25216 17.4268 6.25216 17.681 6.50621L21.1496 9.97476C21.4036 10.2288 21.4036 10.6408 21.1496 10.8949L17.681 14.3634C17.5535 14.4917 17.387 14.5551 17.2206 14.5551Z"
                      fill="white"
                    />
                  </g>
                  <defs>
                    <clipPath id="clip0_45_1539">
                      <rect width="20.8123" height="20.8123" fill="white" transform="translate(0.527832 0.896851)" />
                    </clipPath>
                  </defs>
                </svg>
              </button>
            ) : (
              <Link href="/login">
                <button className="login-button">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="22"
                    height="22"
                    viewBox="0 0 22 22"
                    fill="none"
                  >
                    <g clipPath="url(#clip0_45_1539)">
                      <path
                        d="M8.33221 10.8696C5.94146 10.8696 3.9964 8.92468 3.9964 6.53393C3.9964 4.14318 5.94146 2.19812 8.33221 2.19812C10.723 2.19812 12.668 4.14318 12.668 6.53393C12.668 8.92468 10.723 10.8696 8.33221 10.8696ZM8.33221 3.49885C6.65867 3.49885 5.29713 4.86023 5.29713 6.53393C5.29713 8.20747 6.65867 9.56885 8.33221 9.56885C10.0058 9.56885 11.3673 8.20747 11.3673 6.53393C11.3673 4.86023 10.0058 3.49885 8.33221 3.49885Z"
                        fill="white"
                      />
                      <path
                        d="M15.4862 20.4082H1.1782C0.819194 20.4082 0.527832 20.1169 0.527832 19.7579V16.7228C0.527832 14.4518 2.37572 12.6039 4.64675 12.6039H12.0176C14.2887 12.6039 16.1366 14.4518 16.1366 16.7228V19.7579C16.1366 20.1169 15.8452 20.4082 15.4862 20.4082ZM1.82856 19.1075H14.8358V16.7228C14.8358 15.169 13.5715 13.9046 12.0176 13.9046H4.64675C3.09293 13.9046 1.82856 15.169 1.82856 16.7228V19.1075Z"
                        fill="white"
                      />
                      <path
                        d="M20.6891 11.0862H13.3183C12.9593 11.0862 12.668 10.7949 12.668 10.4359C12.668 10.0769 12.9593 9.78552 13.3183 9.78552H20.6891C21.0481 9.78552 21.3394 10.0769 21.3394 10.4359C21.3394 10.7949 21.0481 11.0862 20.6891 11.0862Z"
                        fill="white"
                      />
                      <path
                        d="M17.2206 14.5551C17.054 14.5551 16.8876 14.4917 16.7609 14.3644C16.5069 14.1102 16.5069 13.6983 16.7609 13.4443L19.77 10.4352L16.7609 7.42618C16.5069 7.17213 16.5069 6.76026 16.7609 6.50621C17.015 6.25216 17.4268 6.25216 17.681 6.50621L21.1496 9.97476C21.4036 10.2288 21.4036 10.6408 21.1496 10.8949L17.681 14.3634C17.5535 14.4917 17.387 14.5551 17.2206 14.5551Z"
                        fill="white"
                      />
                    </g>
                    <defs>
                      <clipPath id="clip0_45_1539">
                        <rect width="20.8123" height="20.8123" fill="white" transform="translate(0.527832 0.896851)" />
                      </clipPath>
                    </defs>
                  </svg>
                  <span>Login</span>
                </button>
              </Link>
            )}

            {/* <Link href="/pc-builder">
              <button className="gaming-pc-button">
                   <svg
                    xmlns="http://www.w3.org/2000/svg"
                    xmlnsXlink="http://www.w3.org/1999/xlink"
                    id="Group_939"
                    data-name="Group 939"
                    width="19.831"
                    height="18.543"
                    viewBox="0 0 19.831 18.543"
                    className="injected-svg"
                    data-src="/assets/images/icons/PCbuild.svg"
                >
                  <defs>
                    <clipPath id="clip-path-278">
                      <rect
                          id="Rectangle_1588"
                          data-name="Rectangle 1588"
                          width="19.831"
                          height="18.543"
                      ></rect>
                    </clipPath>
                  </defs>
                  <g
                      id="Group_938"
                      data-name="Group 938"
                      transform="translate(0 0)"
                      clip-path="url(#clip-path-278)"
                  >
                    <path
                        id="Path_2465-279"
                        data-name="Path 2465"
                        d="M93.7,6.929q0,2.944,0,5.887a.99.99,0,0,1-1.075,1.076q-1.891,0-3.783,0a.985.985,0,0,1-1.066-1.058q0-4.421,0-8.842c0-.962,0-1.923,0-2.884A1.006,1.006,0,0,1,88.894,0q1.832,0,3.665,0A1.015,1.015,0,0,1,93.7,1.137q0,2.9,0,5.792M90.712,3.32h0c.464,0,.928-.008,1.392,0,.212.005.318-.042.31-.284-.013-.4,0-.415-.3-.415-.92,0-1.841.006-2.761,0-.23,0-.32.077-.293.3a.611.611,0,0,1,0,.141c-.022.195.063.265.257.261.464-.009.928,0,1.392,0m.049.629H89.509c-.454,0-.447,0-.448.447,0,.181.059.253.245.252.945-.006,1.889-.007,2.834,0,.206,0,.294-.069.268-.274a.579.579,0,0,1,0-.141c.026-.213-.056-.3-.278-.288-.456.014-.913,0-1.37,0M90.746,1.3H89.353c-.282,0-.291.012-.291.344s0,.35.283.35c.881,0,1.763,0,2.644,0,.44,0,.433,0,.425-.447,0-.181-.065-.252-.251-.248-.472.009-.944,0-1.417,0m.694,7.645a.7.7,0,1,0-.705.7.694.694,0,0,0,.705-.7m-.7,2.391a.407.407,0,0,0,.4-.41.41.41,0,1,0-.4.41"
                        transform="translate(-73.868 0)"
                    ></path>
                    <path
                        id="Path_2466-280"
                        data-name="Path 2466"
                        d="M7.868,26.67a.475.475,0,0,0,.378.454c.34.094.687.162,1.034.228a.356.356,0,0,1,.261.549.408.408,0,0,1-.291.094C8,28,6.744,28,5.492,28c-.512,0-1.024,0-1.536,0-.166,0-.294-.021-.3-.235-.01-.308.021-.358.26-.4.347-.065.7-.129,1.036-.222a.49.49,0,0,0,.406-.439c-.1-.009-.2-.026-.3-.026-1.3,0-2.6.005-3.9-.009a1.512,1.512,0,0,1-.675-.153.9.9,0,0,1-.467-.847q0-3.912,0-7.823a.992.992,0,0,1,1.12-1.079q4.219,0,8.438,0c.859,0,1.718-.006,2.576,0a.984.984,0,0,1,1.069,1.058q.006,3.864,0,7.729a1.084,1.084,0,0,1-.25.789,1.059,1.059,0,0,1-.826.336c-1.292,0-2.584,0-3.876,0h-.4M6.616,18.052q-2.446,0-4.891,0c-.424,0-.425,0-.425.418q0,2.918,0,5.836c0,.407,0,.412.4.412q4.974,0,9.948,0c.2,0,.281-.076.281-.279q-.007-3.06,0-6.12c0-.206-.082-.274-.283-.274-1.678,0-3.355,0-5.033,0m.41,7.645a.412.412,0,0,0-.426-.411.4.4,0,0,0-.39.393.408.408,0,1,0,.816.019"
                        transform="translate(-0.01 -14.104)"
                    ></path>
                    <path
                        id="Path_2467-281"
                        data-name="Path 2467"
                        d="M6.609,96.273h5.864a.644.644,0,0,1,.736.72c0,.615,0,1.229,0,1.844a.658.658,0,0,1-.717.725q-5.828,0-11.656-.007a1.078,1.078,0,0,1-.608-.183.708.708,0,0,1-.214-.491C-.009,98.244,0,97.6.007,96.967A.624.624,0,0,1,.7,96.278q2.955,0,5.911,0Zm-.648,1.963H4.379c-.465,0-.459,0-.441.471.006.165.075.219.231.219q1.782,0,3.565,0c.167,0,.227-.074.218-.23a.991.991,0,0,1,0-.165c.023-.218-.054-.308-.29-.3-.566.015-1.133,0-1.7,0M7.927,97.6h.236c.47,0,.463,0,.45-.465,0-.178-.08-.234-.245-.229-.22.006-.44,0-.66,0-.484,0-.484,0-.456.482,0,.016-.005.038,0,.046.057.057.112.15.178.16a3.462,3.462,0,0,0,.494.007m1.32.639v-.005c-.071,0-.141,0-.212,0-.489-.007-.5,0-.462.5.01.139.065.2.2.2.259,0,.518,0,.777,0,.386,0,.386,0,.383-.393,0-.023,0-.047,0-.071.011-.157-.053-.234-.219-.225s-.314,0-.471,0m-7.928-.006v0H1.083c-.489,0-.508.015-.445.5a.266.266,0,0,0,.18.178,6.806,6.806,0,0,0,.706.011c.492,0,.523-.034.456-.523a.25.25,0,0,0-.168-.163,3.44,3.44,0,0,0-.494-.008m1.335-.972c0-.357,0-.357-.37-.355-.332,0-.332,0-.329.4,0,.3,0,.3.381.3.312,0,.321-.01.319-.341m9.231-.016c0,.356,0,.356.345.357s.354-.007.355-.3c0-.39,0-.39-.311-.391-.388,0-.388,0-.389.338M10.9,97.6c.364,0,.364,0,.364-.367,0-.329,0-.329-.375-.329-.318,0-.326.008-.325.332,0,.365,0,.365.336.364m-1.325,0c.363,0,.363,0,.363-.364,0-.327,0-.331-.324-.331-.377,0-.377,0-.377.376,0,.315,0,.319.338.318M1.33,97.245c0-.341,0-.341-.362-.342-.33,0-.338.007-.338.319,0,.377,0,.377.323.377.377,0,.377,0,.376-.354M6.284,96.9c-.361,0-.361,0-.36.393,0,.3,0,.3.4.3.3,0,.3,0,.3-.4,0-.285-.009-.292-.342-.29m-1.327,0c-.344,0-.353,0-.357.273-.006.411,0,.417.309.422.388.006.388.006.391-.285,0-.406,0-.406-.343-.41m-1.343.7c.362,0,.362,0,.361-.389,0-.3,0-.3-.349-.3s-.348,0-.347.4c0,.292,0,.3.335.295m8.609,1.323c.364,0,.364,0,.363-.388,0-.3,0-.305-.4-.3-.3,0-.3,0-.3.374,0,.319,0,.319.336.318m-.962-.348c0-.342,0-.342-.433-.34-.269,0-.269,0-.267.38,0,.312,0,.313.418.31.277,0,.284-.011.282-.35m-7.945,0c0-.341,0-.341-.384-.341-.314,0-.319,0-.319.31,0,.379,0,.379.347.379s.356,0,.356-.348"
                        transform="translate(0 -81.02)"
                    ></path>
                    <path
                        id="Path_2468-282"
                        data-name="Path 2468"
                        d="M97.527,105.579l1.146.249c.127.027.162.1.138.225a1.7,1.7,0,0,1-.823,1.21.889.889,0,0,1-.925,0,1.663,1.663,0,0,1-.82-1.21c-.022-.121.009-.2.137-.225.383-.083.765-.168,1.147-.251"
                        transform="translate(-80.989 -88.852)"
                    ></path>
                    <path
                        id="Path_2469-283"
                        data-name="Path 2469"
                        d="M96.242,97.909a1.208,1.208,0,0,1,1.1-1.33v1.1l-1.1.233"
                        transform="translate(-80.989 -81.278)"
                    ></path>
                    <path
                        id="Path_2470-284"
                        data-name="Path 2470"
                        d="M105.549,97.684V96.589a1.215,1.215,0,0,1,1.1,1.328l-1.1-.234"
                        transform="translate(-88.826 -81.286)"
                    ></path>
                  </g>
                </svg>
                
                <span>PC Builder</span>
              </button>
            </Link> */}
          </FlexBox>
        </Container>
      </StyledNavbar>

      {/* Mega Menu Dropdown — rendered outside StyledNavbar so it can be full-width */}
      {activeMenu && (
        <Box
          onMouseEnter={handleDropdownMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {(navbarNavigations as NavItem[]).map((nav) =>
            nav.title === activeMenu && nav.megaMenu ? (
              <MegaMenuDropdown key={nav.title} columns={nav.megaMenu} topOffset={navbarBottom}/>
            ) : null
          )}
        </Box>
      )}
    </>
  );
};

export default Navbar;