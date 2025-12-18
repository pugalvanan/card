import profilepic from "./assets/profileimage.jpg"
function Card()
{
    return (
        <div className="Card">
            <img className="card-image"src={profilepic} alt="profie picture"></img>
            <h2>K PUGALAVANAN</h2>
            <p>PSG COLLEGE OF TECHNOLOGY
                 COIMBATORE
            </p>
        </div>

    );

}
export default Card;