import { GetServerSideProps } from "next";
import fs from "fs";
import path from "path";

export const getServerSideProps: GetServerSideProps = async (context) => {
    const { slug } = context.params as { slug?: string };

    if (!slug) {
        return { notFound: true };
    }

    try {
        const filePath = path.join(process.cwd(), "public", "oldurl_mapping.json");
        const fileContents = fs.readFileSync(filePath, "utf-8");
        const mapping = JSON.parse(fileContents) as Record<string, string>;
        const newslug = mapping[`${slug}`];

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
