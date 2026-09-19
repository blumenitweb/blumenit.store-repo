import { GetServerSideProps } from "next";

const oldUrlMapping = require("../../../public/oldurl_mapping.json") as Record<string, string>;

export const getServerSideProps: GetServerSideProps = async (context) => {
    const { slug } = context.params as { slug?: string };

    if (!slug) {
        return { notFound: true };
    }

    try {
        const newslug = oldUrlMapping[slug];

        if (newslug) {
            console.log(`Redirecting old product → /product/${slug} → /${newslug}`);
                const newurl = `https://blumenit.com/${newslug}`

            return {
                redirect: {
                    destination: newurl,
                    permanent: true,
                },
            };
        }
    } catch (err) {
        console.error("Mapping file read failed:", err);
    }

    return {
        redirect: {
            destination: `https://blumenit.com/${slug}`,
            permanent: true, // 301
        },
    };
};

export default function LegacyProductRedirect() {
    return null;
}
