function LikeButton() {
    const like = (event) => {
        console.log(event)
        debugger;
    }
    const dislike = (event) => {
        console.log('dislike', event)
    }

const handleLike = (event) => {
    const text = event.target.innerText
    console.log(text)

}

    return (
        <>
            <button className="btn" onClick={handleLike}>Like</button>
            <button className="btn btn-dash btn-primary" onClick={handleLike}>Dislike</button>
        </>
    );
}
export default LikeButton