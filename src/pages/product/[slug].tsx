import { GetServerSideProps } from "next";

export const getServerSideProps: GetServerSideProps = async (context) => {
    const { slug } = context.params as { slug?: string };

    if (!slug) {
        return { notFound: true };
    }

    return {
        redirect: {
            destination: `/${slug}`,
            permanent: true, // 301
        },
    };
};

export default function LegacyProductRedirect() {
    return null;
}
