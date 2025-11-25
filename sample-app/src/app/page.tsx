import LikeButton from "./_components/like-button";

function Header(props: { title: string; }) {
    return <h1>{
        props.title ? `Cool ${props.title}` : 'Vinz'
    }</h1>;
}

export default function HomePage() {
    const names = ["Vinz", "Grace"];

    return (
        <div>
            <Header title="Vinz" />
            <Header title="" />

            <ul>
                {names.map((name) => (
                    <li key={name}>{name}</li>
                ))}
            </ul>

            <LikeButton/>
        </div>
    );
}