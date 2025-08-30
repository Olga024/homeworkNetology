function LikeButton() {
    const handleLike = (event) => {
        let text = event.target.innerText;
        text = text + "---";
        console.log(text);

    }

    return (
        <>
            <button className="btn" onClick={handleLike}>Like</button>
            <button className="btn btn-dash btn-primary" onClick={handleLike}>Dislike</button>
        </>
    );
}
export default LikeButton