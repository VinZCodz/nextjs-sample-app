import Link from "next/link"

export default async function Page() {
    const data = await fetch('https://jsonplaceholder.typicode.com/posts')
    const posts = await data.json()
    return (
        <div>
            <div className="flex gap-4 flex-wrap">
                {posts.map((post: Post) => (
                    <Link href={`/blog/${post.id}`} className="border p-4">
                        {post.title}
                    </Link>
                ))}
            </div>
        </div>

    )
}

interface Post {
    userId: number,
    id: number,
    title: string,
    body: string
}