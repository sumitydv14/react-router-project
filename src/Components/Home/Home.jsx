import home  from '../../assets/home.jpg';

const Home = () => {
    return(
        <main className="w-2/4 mx-auto text-center">
            <img src={home}  alt="home-image" className='mx-auto mb-10' />
            <h1 className="text-3xl mb-5">Lorem ipsum dolor sit amet consectetur adipisicing elit</h1>
        </main>
    )
}
export default Home;