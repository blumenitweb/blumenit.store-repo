import React, { useState } from "react";
import { useRouter } from "next/router";
import {
  StyledGaming2Container,
  VideoBackgroundWrapper,
  CategoryDropdownWrapper,
  GlassmorphicDropdown,
  DropdownLabel,
  ScrollableCategoryList,
  CategoryItem,
  HomeBtnWrapper,
  HomeButton,
} from "./NewGamingPageStyled";
import Icon from "@component/icon/Icon";

interface CategoryOption {
  label: string;
  slug: string;
}

interface NewGamingPageProps {
  videoUrl?: string;
}

const CATEGORIES: CategoryOption[] = [
  { label: "Gaming Motherboards", slug: "gaming-motherboard" },
  { label: "Gaming Ram", slug: "gaming-ram" },
  { label: "Gaming PC", slug: "gaming-pc" },
  { label: "Gaming Headphone", slug: "gaming-headphone" },
  { label: "Gaming Chasis", slug: "gaming-chasis" },
  { label: "Gaming Mouse Pad", slug: "gaming-mouse-pad" },
  { label: "Gaming Chair", slug: "gaming-chair" },
  { label: "Gaming Graphic Card", slug: "graphic-card" },
];

const NewGamingPage: React.FC<NewGamingPageProps> = ({
  videoUrl = "/assets/images/Gaming.mp4",
}) => {
  const router = useRouter();
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const [videoError, setVideoError] = useState(false);

  const handleVideoError = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    console.error("Video failed to load:", e);
    setVideoError(true);
  };

  const handleCategoryClick = (slug: string) => {
    setSelectedSlug(slug);
    router.push(`/${slug}`);
  };

  return (
    <StyledGaming2Container>
      <VideoBackgroundWrapper>
        {!videoError && (
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Gaming background video"
            onError={handleVideoError}
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          >
            <source src="/assets/images/Gaming.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        )}
        {videoError && (
          <div style={{
            width: "100%", height: "100%", backgroundColor: "#0F3460",
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "white", fontSize: "16px",
          }}>
            Background video unavailable.
          </div>
        )}
      </VideoBackgroundWrapper>

      {/* Home button — left side */}
      <HomeBtnWrapper>
        <HomeButton
          onClick={() => router.push("/")}
          title="Go to Home"
          aria-label="Home"
        >
          <Icon size="22px" defaultcolor="currentColor">home</Icon>
        </HomeButton>
      </HomeBtnWrapper>

      {/* Category list — right side */}
      <CategoryDropdownWrapper>
        <GlassmorphicDropdown>
          <DropdownLabel>Choose Category</DropdownLabel>
          <ScrollableCategoryList>
            {CATEGORIES.map((cat) => (
              <CategoryItem
                key={cat.slug}
                $active={selectedSlug === cat.slug}
                onClick={() => handleCategoryClick(cat.slug)}
              >
                {cat.label}
              </CategoryItem>
            ))}
          </ScrollableCategoryList>
        </GlassmorphicDropdown>
      </CategoryDropdownWrapper>
    </StyledGaming2Container>
  );
};

export default NewGamingPage;