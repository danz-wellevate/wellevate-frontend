// src/app/page.tsx

async function getPosts() {
    const res = await fetch('http://homestay.local/graphql', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            query: `
                query {
                    posts {
                        nodes {
                            id
                            title
                            slug
                            date
                        }
                    }
                }
            `
        }),
        cache: 'no-store'
    });
    const { data } = await res.json();
    return data.posts.nodes;
}

export default async function Home() {
    const posts = await getPosts();
    return (
        <main>
            <h1>Wellevate Blog</h1>
            {posts.map((post: any) => (
                <div key={post.id}>
                    <h2>
                        <a href={`/posts/${post.slug}`}>{post.title}</a>
                    </h2>
                    <p>{post.date}</p>
                </div>
            ))}
        </main>
    );
}