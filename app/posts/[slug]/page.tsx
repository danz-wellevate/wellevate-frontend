async function getPost(slug: string) {
    const res = await fetch('http://homestay.local/graphql', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            query: `
                query GetPost($slug: ID!) {
                    post(id: $slug, idType: SLUG) {
                        id
                        title
                        date
                        content
                    }
                }
            `,
            variables: { slug }
        }),
        cache: 'no-store'
    });
    const json = await res.json();
    return json.data.post;
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const post = await getPost(slug);
    return (
        <main>
            <h1>{post.title}</h1>
            <p>{post.date}</p>
            <div dangerouslySetInnerHTML={{ __html: post.content }} />
        </main>
    );
}