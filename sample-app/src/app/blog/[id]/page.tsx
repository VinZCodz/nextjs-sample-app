interface RouteParams {
    params: {
        id: string
    }
}
const Post = async ({ params }: RouteParams) => {
    const { id } = await params;

    return (
        <div>
            <h1>Post_{id}</h1>
        </div>
    )
}

export default Post;