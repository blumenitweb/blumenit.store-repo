// src/pages/our-experts/[slug].tsx
import { GetStaticPaths, GetStaticProps } from "next";
import {
    Container,
    Typography,
    Box,
    Grid,
    Card,
    CardContent,
    Chip,
    Divider,
    Link as MuiLink,
    Stack,
    Avatar,
    useTheme,
} from "@mui/material";
import NavbarLayout from "@component/layout/NavbarLayout";
import { experts, getExpertBySlug, Expert } from "@data/experts"; // adjust path as needed
import Head from "next/head";

// === REACT ICONS IMPORTS ===
import { FaWhatsapp as WhatsAppIcon } from "react-icons/fa";
import { FiPhone as PhoneIcon } from "react-icons/fi";
import { MdEmail as EmailIcon } from "react-icons/md";
import { MdLocationOn as LocationOnIcon } from "react-icons/md";
import { AiFillStar as StarIcon } from "react-icons/ai";
import { FiHelpCircle as QuestionMarkIcon } from "react-icons/fi";
import { MdComputer as ComputerIcon } from "react-icons/md";
import { GiWaterDrop as WaterDropIcon } from "react-icons/gi";
import { FaGlobe as PublicIcon } from "react-icons/fa";
import { MdBuild as BuildIcon } from "react-icons/md";
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube, FaLinkedin } from "react-icons/fa";

// === LIGHT THEME STYLED COMPONENTS ===
const StyledCard = styled(Card)(({ theme }) => ({
    backgroundColor: "#fff",
    color: "#333",
    borderRadius: "12px",
    border: "1px solid #e0e0e0",
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
    transition: "transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out",
    "&:hover": {
        transform: "translateY(-4px)",
        boxShadow: "0 8px 24px rgba(0,0,0,0.08)",
    },
}));

const StatBox = styled(Box)(({ theme }) => ({
    textAlign: "center",
    padding: "16px",
    "& h4": {
        fontWeight: "bold",
        color: theme.palette.primary.main,
        margin: 0,
        fontSize: "1.5rem",
    },
    "& p": {
        fontSize: "12px",
        color: "#666",
        margin: 0,
    },
}));

const ServiceCard = styled(Card)(({ theme }) => ({
    backgroundColor: "#f9fafb",
    color: "#333",
    borderRadius: "12px",
    border: "1px solid #e0e0e0",
    padding: "16px",
    display: "flex",
    alignItems: "flex-start",
    gap: "12px",
    "& .icon": {
        width: 40,
        height: 40,
        borderRadius: "8px",
        backgroundColor: theme.palette.primary.light,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: theme.palette.primary.main,
    },
    "& h5": {
        margin: 0,
        fontWeight: "bold",
    },
    "& p": {
        fontSize: "14px",
        color: "#666",
        marginTop: "8px",
    },
}));

const TestimonialCard = styled(Card)(({ theme }) => ({
    backgroundColor: "#f9fafb",
    color: "#333",
    borderRadius: "12px",
    border: "1px solid #e0e0e0",
    padding: "20px",
    position: "relative",
    "&::after": {
        content: '"99"',
        position: "absolute",
        top: "10px",
        right: "10px",
        fontSize: "24px",
        color: "rgba(0,0,0,0.05)",
        fontWeight: "bold",
    },
}));

const InsightCard = styled(Box)(({ theme }) => ({
    backgroundColor: "#f9fafb",
    borderRadius: "12px",
    border: "1px solid #e0e0e0",
    padding: "20px",
    display: "flex",
    gap: "12px",
    alignItems: "flex-start",
}));

const GradientCTA = styled(Box)(({ theme }) => ({
    background: "linear-gradient(135deg, #4F46E5 0%, #0EA5E9 100%)",
    padding: "40px 20px",
    borderRadius: "16px",
    textAlign: "center",
    color: "#fff",
    "& h2": {
        fontWeight: "bold",
        marginBottom: "16px",
    },
    "& p": {
        fontSize: "16px",
        marginBottom: "24px",
        opacity: 0.9,
    },
}));

const ContactInfoBox = styled(Box)(({ theme }) => ({
    backgroundColor: "#fff",
    borderRadius: "12px",
    padding: "24px",
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
    "& .info-item": {
        display: "flex",
        alignItems: "center",
        gap: "12px",
        "& svg": {
            color: theme.palette.primary.main,
            bgcolor: "primary.light",
            borderRadius: "8px",
            padding: "4px",
            width: 32,
            height: 32,
        },
        "& span": {
            fontSize: "14px",
            color: "#333",
        },
        "& a": {
            color: theme.palette.primary.main,
            textDecoration: "none",
            fontWeight: "bold",
        },
    },
}));

import { styled } from "@mui/material/styles";
import Image from "@component/Image";
import React from "react";

const ExpertDetailPage = ({ expert }: { expert: Expert }) => {
    if (!expert) {
        return (
            <Container>
                <Typography variant="h1">Expert Not Found</Typography>
            </Container>
        );
    }

    const theme = useTheme();

    const breadcrumbText = `Home >> Our Experts >> ${expert.name.split(" ")[1]}`;

    // === SERVICES FROM expert.content.specialties ===
    const services = expert.content.specialties.map((item, idx) => {
        const iconIndex = (idx % 4) + 1; // 1, 2, 3, 4
        const iconPath = `/assets/images/experts/ep-${iconIndex}.svg`;
        return { title: item, icon: iconPath };
    });

    const testimonials = expert.content.testimonials
        ? [
            {
                quote: expert.content.testimonials,
                client: "",
                project: "",
            },
        ]
        : [];

    const faq = {
        question: "What's better for Dubai's climate - liquid cooling or air?",
        answer:
            "Mr. Arman recommends AMD CPUs with ASUS TUF cases for dust resistance, plus lower-style airflow for most UAE homes.",
    };

    const expertImages = {
        arman: "/assets/images/experts/arman_gaming_pc_expert_uae.jpg",
        mahtab: "/assets/images/experts/mahtab_motherboard_expert_uae.jpg",
        tariq: "/assets/images/experts/tariq_networking_specialist_dubai.jpg",
        osman: "/assets/images/experts/1.jpg",
        tamarah: "/assets/images/experts/1.jpg",
        ahmed: "/assets/images/experts/ahmed_laptop_specialist_dubai.jpg",
        aqib: "/assets/images/experts/aqib_gaming_cooling_expert.jpg",
    };



    // === FAQ & EXPORT SUPPORT ===
    const faqParts = expert.content.faq.split("<br><br>");
    const mainFaq = faqParts[0] || expert.content.faq;
    const exportSupportText = faqParts[1] || "";

    const exportSupport = exportSupportText
        ? exportSupportText
            .split("- ")
            .filter((s) => s.trim() && !s.includes("Export"))
            .map((item) => ({
                title: item.split(":")[0]?.trim() || item.trim(),
                desc: item.includes(":") ? item.split(":")[1]?.trim() : "International shipping support",
            }))
        : [];

    const imageName = expert.slug.split("-")[0];
    const email = `${imageName}@blumenit.com`;


    return (
        <>
            <Head>
                <title>{`${expert.name} - ${expert.title}`}</title>
                <meta name="description" content={expert.metaDescription} />
                <link rel="canonical" href={`https://www.blumenit.com/our-experts/${expert.slug}`} />
            </Head>

            <Box
                sx={{
                    mb: 2,
                    p: 1,
                    "&::before": {
                        content: '""',
                        display: "block",
                        width: "100%",
                    },
                    position: "relative",
                    "& p": {
                        margin: 0,
                        fontSize: "14px",
                        color: "#333",
                        fontWeight: "bold",
                    },
                }}
            >
                <Typography variant="body2" component="p" sx={{ margin: 0, fontSize: "14px", fontWeight: "bold" }}>
                    <MuiLink href="/" color="inherit" underline="hover">Home</MuiLink>
                    {" >> "}
                    <MuiLink href="/our-experts" color="inherit" underline="hover">Our Experts</MuiLink>
                    {" >> "}
                    {expert.name.startsWith("Ms.") ? "Ms. " : "Mr. "}
                    {expert.name.split(" ")[1]}
                </Typography>
            </Box>

            {/* Hero Section */}
            <Box>
                <>
                    <Grid container spacing={4} alignItems="center">
                        <Grid item xs={12} md={6}>
                            <Chip
                                label={expert.title.split(" | ")[0]}
                                size="small"
                                sx={{
                                    bgcolor: "primary.main",
                                    color: "#fff",
                                    mb: 2,
                                    "& .MuiChip-label": { fontWeight: "bold" },
                                }}
                            />
                            <h1 className="expert-main-title">
                                Meet <span>{expert.name}</span>
                            </h1>
                            <h2 className="expert-sub-title">
                                {expert.meetText.split(" | ")[0]}
                            </h2>
                            <p
                                className="common-para expert-details"
                                dangerouslySetInnerHTML={{ __html: expert.content.intro }}
                            ></p>
                            {expert.whatsapp && (
                            <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
                                <MuiLink
                                    href={expert.whatsappLink}
                                    target="_blank"
                                    rel="noopener"
                                    sx={{
                                        bgcolor: "primary.main",
                                        color: "#fff",
                                        px: 3,
                                        py: 1.5,
                                        borderRadius: "8px",
                                        textDecoration: "none",
                                        fontWeight: "bold",
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 1,
                                        "&:hover": {
                                            bgcolor: "primary.dark",
                                        },
                                    }}
                                >
                                    <WhatsAppIcon size={16} />
                                    Speak with {expert.name.split(" ")[1]}
                                </MuiLink>
                                <MuiLink
                                    href={`tel:${expert.whatsapp.replace(/\D/g, "")}`}
                                    sx={{
                                        bgcolor: "#fff",
                                        color: "#333",
                                        px: 3,
                                        py: 1.5,
                                        borderRadius: "8px",
                                        textDecoration: "none",
                                        fontWeight: "bold",
                                        display: "flex",
                                        alignItems: "center",
                                        gap: 1,
                                        border: "1px solid #ddd",
                                        "&:hover": {
                                            bgcolor: "#f5f5f5",
                                        },
                                    }}
                                >
                                    <PhoneIcon size={16} />
                                    Call: {expert.whatsapp}
                                </MuiLink>
                            </Stack>
                            )}

                        </Grid>
                        <Grid item xs={12} md={6}>
                            <Box
                                sx={{
                                    position: "relative",
                                    borderRadius: "12px",
                                    overflow: "hidden",
                                    boxShadow: "0 8px 32px rgba(0,0,0,0.08)",
                                }}
                            >
                                <Image
                                    src={expertImages[imageName] || `/assets/images/experts/${imageName}.jpg`}
                                    alt={expert.alt}
                                    width={400}
                                    height={200}
                                    style={{ width: "100%", height: "auto", display: "block" }}
                                />

                                <Box
                                    sx={{
                                        position: "absolute",
                                        bottom: 16,
                                        right: 16,
                                        bgcolor: "primary.main",
                                        color: "#fff",
                                        px: 2,
                                        py: 0.5,
                                        borderRadius: "20px",
                                        fontSize: "12px",
                                        fontWeight: "bold",
                                    }}
                                >
                                    Available Now
                                </Box>
                            </Box>
                        </Grid>
                    </Grid>
                </>
            </Box>

            {/* Services Section */}
            <Box className="section-area">
                <>
                    <h2>
                        {expert.titleSecond}
                    </h2>
                    <Typography variant="body1" align="center" paragraph sx={{ color: "#666" }}>
                        Mr. {expert.name.split(" ")[1]} specializes in:
                    </Typography>

                    <Grid container spacing={3} sx={{ mt: 3 }}>
                        {services.slice(0, 4).map((service, index) => (
                            <Grid item xs={12} sm={6} md={3} key={index}>
                                <ServiceCard className="service-card">
                                    <Box className="icon">
                                        <img
                                            src={service.icon}
                                            alt=""
                                            width={30}
                                            height={30}
                                            style={{ display: 'block' }}
                                        />
                                    </Box>
                                    <Box>
                                        <Typography variant="h5" dangerouslySetInnerHTML={{ __html: service.title }} />

                                    </Box>
                                </ServiceCard>
                            </Grid>
                        ))}
                    </Grid>
                </>
            </Box>

            {/* Testimonials */}
            {(expert.content.testimonials || expert.slug.includes("arman")) && (
                <Box className="section-area">
                    <Container>
                        <h2>
                            {expert.slug.includes("osman")
                                ? "Landmark Projects"
                                : expert.slug.includes("tariq")
                                    ? "Notable Projects"
                                    : "Notable Projects & Client Testimonials"}
                        </h2>

                        <Grid container spacing={3} sx={{ mt: 3 }} className="custom-testimonial">
                            {testimonials.map((t, index) => (
                                <Grid item xs={12} md={6} key={index}>
                                    <TestimonialCard>
                                        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
                                            {[...Array(5)].map((_, i) => (
                                                <StarIcon key={i} size={14} color="#f59e0b" />
                                            ))}
                                        </Box>
                                        <Typography
                                            variant="body1"
                                            paragraph
                                            sx={{ color: "#333", fontStyle: "italic" }}
                                            dangerouslySetInnerHTML={{ __html: t.quote }}
                                        />
                                        <Divider sx={{ my: 1, borderColor: "#eee" }} />
                                        <Typography variant="caption" sx={{ color: "#3b82f6", fontWeight: "bold" }}>
                                            {t.client}
                                        </Typography>
                                        <Typography variant="caption" sx={{ color: "#666", display: "block" }}>
                                            {t.project}
                                        </Typography>
                                    </TestimonialCard>
                                </Grid>
                            ))}
                        </Grid>
                    </Container>
                </Box>
            )}

            {/* Expert Insights */}
            <Box className="section-area">
                <Container>
                    <h2>
                        {expert.slug.includes("mahtab") || expert.slug.includes("tariq")
                            ? "Expert Recommendations"
                            : "Expert Insights"}
                    </h2>
                    <Typography variant="body1" align="center" paragraph sx={{ color: "#666" }}>
                        Professional advice from years of experience in the UAE gaming market
                    </Typography>

                    <InsightCard className="insight-card-top">
                        <Box
                            sx={{
                                width: 40,
                                height: 40,
                                borderRadius: "8px",
                                bgcolor: "primary.light",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                            }}
                        >
                            <QuestionMarkIcon size={20} color={theme.palette.primary.main} />
                        </Box>
                        <Box>
                            <Typography
                                variant="body1"
                                sx={{ color: "#333" }}
                                dangerouslySetInnerHTML={{ __html: mainFaq }}
                            />
                        </Box>
                    </InsightCard>

                    {exportSupport.length > 0 && (
                        <>
                            <h2>Export Support</h2>
                            <Typography variant="body2" align="center" paragraph sx={{ color: "#666" }}>
                                {expert.name} assists with:
                            </Typography>

                            {/* === STATIC EXPORT SUPPORT / TIP SECTION === */}
                            {(() => {
                                if (expert.name.includes("Arman")) {
                                    return (
                                        <Grid container spacing={3} sx={{ mt: 2 }} className="expert-box-area">
                                            <Grid item xs={12} sm={6} md={4}>
                                                <ServiceCard className="service-card card-2">
                                                    <Box className="icon">
                                                        <PublicIcon size={20} />
                                                    </Box>
                                                    <Box>
                                                        <Typography variant="body2" component="div">
                                                            - Gaming PC shipments to{" "}
                                                            <MuiLink href="/qatar-gaming-components" color="inherit" underline="hover">
                                                                Qatar
                                                            </MuiLink>{" "}
                                                            and{" "}
                                                            <MuiLink href="/egypt-computer-wholesale" color="inherit" underline="hover">
                                                                Egypt
                                                            </MuiLink>
                                                            <br />
                                                            -{" "}
                                                            <MuiLink href="/vga-card-nvidia-vs-amd" color="inherit" underline="hover">
                                                                NVIDIA vs AMD GPU
                                                            </MuiLink>{" "}
                                                            selection for different voltage standards
                                                            <br />
                                                            - Documentation for{" "}
                                                            <MuiLink href="/bahrain-it-distributor" color="inherit" underline="hover">
                                                                Bahrain
                                                            </MuiLink>{" "}
                                                            and{" "}
                                                            <MuiLink href="/nigeria-computer-exporter-uae" color="inherit" underline="hover">
                                                                Nigeria
                                                            </MuiLink>{" "}
                                                            imports
                                                        </Typography>
                                                    </Box>
                                                </ServiceCard>
                                            </Grid>
                                        </Grid>
                                    );
                                }

                                if (expert.name.includes("Mahtab")) {
                                    return (
                                        <Grid container spacing={3} sx={{ mt: 2 }} className="expert-box-area">
                                            <Grid item xs={12} sm={6} md={4}>
                                                <ServiceCard className="service-card card-2">
                                                    <Box className="icon">
                                                        <PublicIcon size={20} />
                                                    </Box>
                                                    <Box>
                                                        <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                                                            Laptop Tip
                                                        </Typography>
                                                        <Typography variant="body2" component="div">
                                                            For{" "}
                                                            <MuiLink href="/computer-parts-bur-dubai" color="inherit" underline="hover">
                                                                Bur Dubai
                                                            </MuiLink>{" "}
                                                            commuters, he recommends{" "}
                                                            <MuiLink href="/lenovo-loq-dubai" color="inherit" underline="hover">
                                                                Lenovo LOQ
                                                            </MuiLink>{" "}
                                                            with{" "}
                                                            <MuiLink href="/samsung-990-pro-ssd" color="inherit" underline="hover">
                                                                Gen4 SSDs
                                                            </MuiLink>{" "}
                                                            for durability against heat/sand.
                                                        </Typography>
                                                    </Box>
                                                </ServiceCard>
                                            </Grid>
                                        </Grid>
                                    );
                                }

                                if (expert.name.includes("Tariq")) {
                                    return (
                                        <Grid container spacing={3} sx={{ mt: 2 }} className="expert-box-area">
                                            <Grid item xs={12} sm={6} md={4}>
                                                <ServiceCard className="service-card card-2">
                                                    <Box className="icon">
                                                        <PublicIcon size={20} />
                                                    </Box>
                                                    <Box>
                                                        <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                                                            Pro Tip
                                                        </Typography>
                                                        <Typography variant="body2" component="div">
                                                            For{" "}
                                                            <MuiLink href="/computer-parts-bur-dubai" color="inherit" underline="hover">
                                                                Bur Dubai
                                                            </MuiLink>{" "}
                                                            offices, pair{" "}
                                                            <MuiLink href="/hp-elitebook-dubai" color="inherit" underline="hover">
                                                                HP EliteBooks
                                                            </MuiLink>{" "}
                                                            with{" "}
                                                            <MuiLink href="/samsung-gen5-ssd" color="inherit" underline="hover">
                                                                Gen5 SSDs
                                                            </MuiLink>{" "}
                                                            and VLAN-segmented{" "}
                                                            <MuiLink href="/cisco-poe-switch" color="inherit" underline="hover">
                                                                Cisco switches
                                                            </MuiLink>
                                                            .
                                                        </Typography>
                                                    </Box>
                                                </ServiceCard>
                                            </Grid>
                                        </Grid>
                                    );
                                }

                                if (expert.name.includes("Tamarah")) {
                                    return (
                                        <Grid container spacing={3} sx={{ mt: 2 }} className="expert-box-area">
                                            <Grid item xs={12} sm={6} md={4}>
                                                <ServiceCard className="service-card card-2">
                                                    <Box className="icon">
                                                        <PublicIcon size={20} />
                                                    </Box>
                                                    <Box>
                                                        <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                                                            Global Export Logistics
                                                        </Typography>
                                                        <Typography variant="body2" component="div">
                                                            Ms. Tamarah also manages logistics for exports to{" "}
                                                            <MuiLink href="/ukraine-computer-supplier" color="inherit" underline="hover">
                                                                Ukraine
                                                            </MuiLink>
                                                            ,{" "}
                                                            <MuiLink href="/sudan-tech-distributor" color="inherit" underline="hover">
                                                                Sudan
                                                            </MuiLink>
                                                            ,{" "}
                                                            <MuiLink href="/belarus-tech-distributor" color="inherit" underline="hover">
                                                                Belarus
                                                            </MuiLink>
                                                            , and{" "}
                                                            <MuiLink href="/turkey-computer-wholesale" color="inherit" underline="hover">
                                                                Turkey
                                                            </MuiLink>
                                                            , making BlumenIT a trusted name in both local and global IT hardware supply.
                                                        </Typography>
                                                    </Box>
                                                </ServiceCard>
                                            </Grid>
                                        </Grid>
                                    );
                                }

                                if (expert.name.includes("Ahmed")) {
                                    return (
                                        <Grid container spacing={3} sx={{ mt: 2 }} className="expert-box-area">
                                            <Grid item xs={12} sm={6} md={4}>
                                                <ServiceCard className="service-card card-2">
                                                    <Box className="icon">
                                                        <PublicIcon size={20} />
                                                    </Box>
                                                    <Box>
                                                        <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                                                            Expert Workstation & Server Builds
                                                        </Typography>
                                                        <Typography component="ul" sx={{ pl: 2, m: 0, color: "#333", fontSize: "0.875rem" }}>
                                                            <li>Custom Gaming PC builds for designers and gamers</li>
                                                            <li>Server & NAS deployment with Dell PowerEdge and ASUS servers</li>
                                                            <li>Workstation setups for CAD, 3D modeling, and video editing</li>
                                                            <li>
                                                                Expert in{" "}
                                                                <MuiLink href="/ram-ddr4-vs-ddr5" color="inherit" underline="hover">
                                                                    DDR4 vs DDR5 RAM
                                                                </MuiLink>{" "}
                                                                upgrades and compatibility
                                                            </li>
                                                            <li>
                                                                Consulting on{" "}
                                                                <MuiLink href="/rack-vs-tower-servers-dubai" color="inherit" underline="hover">
                                                                    rack vs tower servers
                                                                </MuiLink>{" "}
                                                                for offices
                                                            </li>
                                                        </Typography>
                                                    </Box>
                                                </ServiceCard>
                                            </Grid>
                                        </Grid>
                                    );
                                }

                                if (expert.name.includes("Aqib")) {
                                    return (
                                        <Grid container spacing={3} sx={{ mt: 2 }} className="expert-box-area">
                                            <Grid item xs={12} sm={6} md={4}>
                                                <ServiceCard className="service-card card-2">
                                                    <Box className="icon">
                                                        <PublicIcon size={20} />
                                                    </Box>
                                                    <Box>
                                                        <Typography variant="subtitle1" fontWeight="bold" gutterBottom>
                                                            Global Export Support
                                                        </Typography>
                                                        <Typography variant="body2" component="div">
                                                            Mr Aqib also supports global exports to{" "}
                                                            <MuiLink href="/qatar-gaming-components" color="inherit" underline="hover">
                                                                Qatar
                                                            </MuiLink>
                                                            ,{" "}
                                                            <MuiLink href="/egypt-computer-wholesale" color="inherit" underline="hover">
                                                                Egypt
                                                            </MuiLink>
                                                            ,{" "}
                                                            <MuiLink href="/nigeria-computer-exporter-uae" color="inherit" underline="hover">
                                                                Nigeria
                                                            </MuiLink>
                                                            ,{" "}
                                                            <MuiLink href="/bahrain-it-distributor" color="inherit" underline="hover">
                                                                Bahrain
                                                            </MuiLink>
                                                            , and{" "}
                                                            <MuiLink href="/ukraine-computer-supplier" color="inherit" underline="hover">
                                                                Ukraine
                                                            </MuiLink>
                                                            , ensuring businesses get access to premium PC parts from Dubai with reliable logistics.
                                                        </Typography>
                                                    </Box>
                                                </ServiceCard>
                                            </Grid>
                                        </Grid>
                                    );
                                }
                                return null;
                            })()}
                        </>
                    )}
                </Container>
            </Box>

            {/* CTA Section with Gradient */}
            <GradientCTA className="cta-section">
                <Typography variant="body1" className="title">
                    {expert.content.cta}
                </Typography>

                <Grid container spacing={3} sx={{ mt: 1, justifyContent: "center" }}>
                    <Grid item xs={12} sm={6} md={4}>
                        <ContactInfoBox>
                            {expert.whatsapp && (
                            <Box className="info-item">
                                <PhoneIcon size={20} />
                                <Box>
                                    <Typography variant="caption" component="div" className="subtitle">Call / WhatsApp</Typography>
                                    <MuiLink href={expert.whatsappLink} target="_blank" rel="noopener">
                                        {expert.whatsapp}
                                    </MuiLink>
                                </Box>
                            </Box>
                            )}
                            <Box className="info-item">
                                <LocationOnIcon size={20} />
                                <Box>
                                    <Typography variant="caption" component="div" className="subtitle">Location</Typography>
                                    <Typography variant="caption">Dubai, UAE - Serving all Emirates</Typography>
                                </Box>
                            </Box>
                        </ContactInfoBox>
                    </Grid>

                </Grid>
            </GradientCTA>
        </>
    );
};

ExpertDetailPage.layout = NavbarLayout;

export default ExpertDetailPage;

// Generate static paths for all experts
export const getStaticPaths: GetStaticPaths = async () => {
    const paths = experts.map((expert) => ({
        params: { slug: expert.slug },
    }));

    return {
        paths,
        fallback: false,
    };
};

// Fetch expert data at build time
export const getStaticProps: GetStaticProps = async ({ params }) => {
    const slug = params?.slug as string;
    const expert = getExpertBySlug(slug);

    if (!expert) {
        return { notFound: true };
    }

    return {
        props: {
            expert,
        },
    };
};