import React from "react";
import { SingleProductProps } from "@redux/types/apiProps";
import Box from "../Box";
import Typography, { H3 } from "../Typography";

export interface ProductDescriptionProps {
    hideTitle?: boolean;
}

const ProductDescription: React.FC<SingleProductProps & ProductDescriptionProps> = ({ hideTitle, ...product }) => {
    // Function to convert YouTube video link to embed format
    const getYoutubeEmbedUrl = (url) => {
        if (!url) return "";
        const videoIdMatch = url.match(
            /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:watch\?v=|embed\/|v\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/
        );
        return videoIdMatch ? `https://www.youtube.com/embed/${videoIdMatch[1]}` : url;
    };

    return (
        <>
            <Box>
                {product?.full_description && (
                    <>
                        {!hideTitle && <H3 mb="1rem">Description:</H3>}
                        <Typography mb="1rem" className="description-section">
                            <div
                                dangerouslySetInnerHTML={{
                                    __html: product?.full_description?.trim(),
                                }}
                            ></div>
                        </Typography>
                    </>
                )}

                {product?.video_link && (
                    <Box mt="2rem">
                        <iframe
                            src={getYoutubeEmbedUrl(product.video_link)}
                            className="youtube-player"
                            allow="autoplay; encrypted-media"
                            title="video"
                            frameBorder="0"
                            allowFullScreen
                        />
                    </Box>
                )}
            </Box>
        </>
    );
};

export default ProductDescription;
