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
import { experts, getExpertBySlug, Expert } from "@data/experts";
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
import Image from "next/image";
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

    // === DYNAMIC STATS BASED ON EXPERT ===
    const getStats = () => {
        if (expert.slug.includes("osman")) {
            return [
                { label: "Systems Configured", value: "400+" },
                { label: "Years Experience", value: "10+" },
                { label: "Client Satisfaction", value: "100%" },
            ];
        } else if (expert.slug.includes("mahtab")) {
            return [
                { label: "Systems Configured", value: "2,500+" },
                { label: "Years Experience", value: "8+" },
                { label: "Client Satisfaction", value: "100%" },
            ];
        } else if (expert.slug.includes("tariq")) {
            return [
                { label: "Networks Deployed", value: "80+" },
                { label: "Years Experience", value: "7+" },
                { label: "Client Satisfaction", value: "100%" },
            ];
        } else {
            return [
                { label: "Custom Builds", value: "3,200+" },
                { label: "Years Experience", value: "9+" },
                { label: "Client Satisfaction", value: "100%" },
            ];
        }
    };

    const stats = getStats();

    // === SERVICES FROM expert.content.specialties ===
    const services = expert.content.specialties.map((item, idx) => {
        let icon = <ComputerIcon size={20} />;
        if (item.includes("Cooling")) icon = <WaterDropIcon size={20} />;
        else if (item.includes("Network") || item.includes("Secure")) icon = <PublicIcon size={20} />;
        else if (item.includes("Server") || item.includes("Storage")) icon = <BuildIcon size={20} />;
        return { title: item, icon };
    });

    // === TESTIMONIALS (if available) ===
    const testimonials = expert.content.testimonials
        ? [
            {
                quote: expert.content.testimonials,
                client: "Client",
                project: "Project",
            },
        ]
        : [];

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

            {/* Hero Section */}
            <Box>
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
                            Meet <span>{expert.name.split(" ")[1]}</span>
                        </h1>
                        <h2 className="expert-sub-title">
                            {expert.title.split(" | ")[0]}
                        </h2>
                        <p
                            className="common-para"
                            dangerouslySetInnerHTML={{ __html: expert.content.intro }}
                        ></p>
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

                        <Grid container spacing={3}>
                            {stats.map((stat, index) => (
                                <Grid item xs={4} key={index}>
                                    <StatBox>
                                        <Typography variant="h4">{stat.value}</Typography>
                                        <Typography variant="body2">{stat.label}</Typography>
                                    </StatBox>
                                </Grid>
                            ))}
                        </Grid>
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
                                src={`/assets/images/experts/${imageName}.jpg`}
                                alt={expert.name}
                                width={600}
                                height={400}
                                style={{ width: "100%", height: "auto", display: "block" }}
                            />

                            <Box
                                sx={{
                                    position: "absolute",
                                    top: 16,
                                    left: 16,
                                    bgcolor: "rgba(0, 123, 255, 0.8)",
                                    color: "#fff",
                                    px: 1.5,
                                    py: 0.5,
                                    borderRadius: "4px",
                                    fontSize: "12px",
                                    fontWeight: "bold",
                                }}
                            >
                                RTX 4090 Specialist
                            </Box>
                            <Box
                                sx={{
                                    position: "absolute",
                                    bottom: 16,
                                    left: 16,
                                    bgcolor: "rgba(100, 0, 200, 0.8)",
                                    color: "#fff",
                                    px: 1.5,
                                    py: 0.5,
                                    borderRadius: "4px",
                                    fontSize: "12px",
                                    fontWeight: "bold",
                                }}
                            >
                                Export Support
                            </Box>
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
            </Box>

            {/* Services Section */}
            <Box className="section-area">
                <Container>
                    <h2>
                        {expert.slug.includes("osman")
                            ? "Enterprise Solutions for UAE's Harsh Climate"
                            : expert.slug.includes("tariq")
                                ? "Secure Networks & Gaming Rigs - Dubai UAE Solutions"
                                : "Gaming PCs, Custom Builds, and Expert Advice"}
                    </h2>
                    <Typography variant="body1" align="center" paragraph sx={{ color: "#666" }}>
                        Specialized services designed for Dubai’s gaming community and international export requirements
                    </Typography>

                    <Grid container spacing={3} sx={{ mt: 3 }}>
                        {services.slice(0, 4).map((service, index) => (
                            <Grid item xs={12} sm={6} md={3} key={index}>
                                <ServiceCard className="service-card">
                                    <Box className="icon">{service.icon}</Box>
                                    <Box>
                                        <Typography variant="h5" dangerouslySetInnerHTML={{ __html: service.title }} />
                                        <p>&nbsp;</p>
                                    </Box>
                                </ServiceCard>
                            </Grid>
                        ))}
                    </Grid>
                </Container>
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
                        <Typography variant="body1" align="center" paragraph sx={{ color: "#666" }}>
                            Real feedback from satisfied customers across Dubai and UAE
                        </Typography>

                        <Grid container spacing={3} sx={{ mt: 3 }}>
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
                                Mr. {expert.name.split(" ")[1]} assists with:
                            </Typography>

                            <Grid container spacing={3} sx={{ mt: 2 }}>
                                {exportSupport.map((item, index) => (
                                    <Grid item xs={12} sm={6} md={4} key={index}>
                                        <ServiceCard className="service-card">
                                            <Box className="icon">
                                                <PublicIcon size={20} />
                                            </Box>
                                            <Box>
                                                <Typography variant="h5">{item.title}</Typography>
                                                <Typography variant="body2">{item.desc}</Typography>
                                            </Box>
                                        </ServiceCard>
                                    </Grid>
                                ))}
                            </Grid>
                        </>
                    )}
                </Container>
            </Box>

            {/* CTA Section with Gradient */}
            <GradientCTA className="cta-section">
                <Typography variant="h2">Ready to Build Your Dream Gaming PC?</Typography>
                <Typography variant="body1">{expert.content.cta}</Typography>

                <Grid container spacing={3} sx={{ mt: 3, justifyContent: "center" }}>
                    <Grid item xs={12} sm={6} md={4}>
                        <ContactInfoBox>
                            <Box className="info-item">
                                <PhoneIcon size={20} />
                                <Box>
                                    <Typography variant="caption" component="div">
                                        Call / WhatsApp
                                    </Typography>
                                    <MuiLink href={expert.whatsappLink} target="_blank" rel="noopener">
                                        {expert.whatsapp}
                                    </MuiLink>
                                </Box>
                            </Box>
                            <Box className="info-item">
                                <EmailIcon size={20} />
                                <Box>
                                    <Typography variant="caption" component="div">
                                        Email
                                    </Typography>
                                    <MuiLink href={`mailto:${email}`}>{email}</MuiLink>
                                </Box>
                            </Box>
                            <Box className="info-item">
                                <LocationOnIcon size={20} />
                                <Box>
                                    <Typography variant="caption" component="div">
                                        Location
                                    </Typography>
                                    <Typography variant="caption">Dubai, UAE - Serving all Emirates</Typography>
                                </Box>
                            </Box>
                        </ContactInfoBox>
                    </Grid>
                    <Grid item xs={12} sm={6} md={4}>
                        <Box sx={{ display: "flex", flexDirection: "column", gap: 2, alignItems: "center" }}>
                            <MuiLink
                                href={expert.whatsappLink}
                                target="_blank"
                                rel="noopener"
                                sx={{
                                    bgcolor: "linear-gradient(135deg, #60A5FA 0%, #8B5CF6 100%)",
                                    color: "#fff",
                                    px: 4,
                                    py: 1.5,
                                    borderRadius: "8px",
                                    textDecoration: "none",
                                    fontWeight: "bold",
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 1,
                                    "&:hover": {
                                        bgcolor: "linear-gradient(135deg, #3B82F6 0%, #7C3AED 100%)",
                                    },
                                }}
                            >
                                <WhatsAppIcon size={16} />
                                Speak with {expert.name.split(" ")[1]}
                            </MuiLink>
                            <Typography variant="caption" sx={{ color: "#ddd", mt: 1 }}>
                                Usually responds within 30 minutes during business hours
                            </Typography>
                        </Box>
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