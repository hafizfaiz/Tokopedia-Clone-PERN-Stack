import {
    RiShoppingBasket2Fill,
    RiServiceBellFill,
    RiMailFill,
} from "react-icons/ri";

function Home() {
    return (
        <>
        <main>
            <div className="container flex justify-center items-center gap-5 py-3">
                <div className="logo flex justify-center items-center">
                    <img className="" alt="tokopedia-logo" src="https://p16-assets-sg.tokopedia-static.net/tos-alisg-i-cqp9s0kcd0-sg/assets-tokopedia-lite/v2/zeus/production/e5b8438b.svg"></img>
                </div>

            <input
                className="searchBar px-4"
                type="text"
                placeholder="Search..."
            />
    
            <div className="navIcons">
                <RiShoppingBasket2Fill />
                <RiServiceBellFill />
                <RiMailFill />
                </div>
            </div>
    
            <div className="banner"></div>
        </main>
        </>
        )
    }

export default Home;