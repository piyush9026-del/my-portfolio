import { useState } from 'react'
import reactLogo from '/react.svg'
import viteLogo from '/react.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  return (
    <>
      <header className="glass-nav">
        <div className="nav-container">
            <h1>Portfolio</h1>
            <nav>
                <a href="#home">Home</a>
                <a href="#about">About</a>
                <a href="#skills">Skills</a>
                <a href="#projects">Projects</a>
                <a href="#contact">Contact</a>
            </nav>
        </div>
    </header>

    <main>
        <section id="home" className="hero-section">
            <div className="glass-box">
                <pre><h1>Hi, I'm <span className="highlight">Piyush Patel</span></h1></pre>
                <p className="hero-text">Welcome to my creative space! I am Piyush, a 2nd-year CSE student passionate about
                    coding and technology.I focus on bridging the gap between smart Machine Learning models and
                    interactive web designs.Whether it is writing backend logic or designing a cool user interface, I
                    love building things from scratch.Scroll down to check out my tech stack, my projects, and what I am
                    currently working on.</p>
            </div>
        </section>

        <section id="about">
            <div className="about-container glass-box">
                <div className="about-content">
                    <h2 className="about-title">About Me</h2>
                    <p>Hello! I am Piyush, a passionate 2nd-year Computer Science and Engineering student at Gurukul
                        Kangri University, Haridwar. I am deeply invested in leveraging technology to solve real-world
                        problems.</p>

                    <p>My technical journey spans across multiple exciting domains. I have built a solid foundation in
                        core programming using C, C++, and Python, which helps me tackle complex logical challenges.
                        Currently, I am expanding my horizons into modern web development, focusing on crafting clean,
                        responsive, and interactive user interfaces using HTML, CSS, and JavaScript.</p>

                    <p>Beyond web development, I have a strong enthusiasm for Artificial Intelligence and Machine
                        Learning. I enjoy bringing data-driven concepts to life and have built practical applications,
                        including a Car Price Prediction model and a Flower Classification app utilizing Streamlit and
                        the Gemini API.</p>

                    <p>Whether it is training a machine learning model, optimizing an algorithm, or designing a sleek
                        web page, I am always eager to learn, build, and push my boundaries as a developer.</p>
                </div>
                <div className="about-image">
                    <img src="mypic.jpeg" alt="Piyush's Image"/>
                </div>
            </div>
        </section>

        <section id="skills">
            <h2 className="section-title">My Skills</h2>
            <div className="skills-container glass-box">
                <ul>
                    <li>C / C++</li>
                    <li>Python</li>
                    <li>HTML & CSS (Learning)</li>
                </ul>
            </div>
        </section>

        <section id="projects">
            <h2 className="section-title">My Projects</h2>
            <div className="project-container">
                <div className="project-card">
                    <div className="project-card-front">
                        <div className="details1 ">
                            <h2>Flower Classification</h2>
                            <div className="front-content">
                                <p>Machine Learning</p>
                                <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Nihil sed minima corporis aperiam, nostrum atque provident? Voluptas consequuntur fugiat neque facilis incidunt saepe repellat ea, nam quas! Consequuntur cum dolorum explicabo corporis facere placeat nam, voluptate iusto itaque vel ex ipsam earum eos natus quasi. Optio velit quisquam deleniti excepturi.</p>
                            </div>
                        </div>
                    </div>
                    <div className="project-card-back">
                        <a className="project-card-title-link" href="https://smart-flower-lens-nqss4te6smfjtn8gcncrks.streamlit.app/" target="_blank">
                            <h3>Smart Flower Lens</h3>
                            <p>Machine Learning</p>
                        </a>
                        <p className="back-content">Lorem ipsum, dolor sit amet consectetur adipisicing elit. Placeat deleniti omnis sint repudiandae fugit facilis porro nemo aut ea, libero culpa deserunt exercitationem, temporibus fugiat, possimus pariatur aperiam iste. Obcaecati ullam alias unde molestias. Delectus id consectetur fuga beatae suscipit laborum animi deleniti natus sapiente molestias atque odio laudantium earum ab, sint officiis dolore voluptate recusandae ipsa culpa ea eum ut reiciendis. Esse, eius. Incidunt inventore animi aliquam assumenda non, quis placeat? Quidem distinctio facilis autem mollitia. Aspernatur eos voluptatum asperiores saepe sunt veniam sit dolore tempore, ducimus quos amet, ipsam maxime officiis, nostrum beatae quod! Modi, corporis distinctio alias error eius consequuntur illo nisi reiciendis eos explicabo perspiciatis repellat eum repellendus, dolor facilis facere laborum sunt earum necessitatibus. Cum sunt totam, id quaerat, vel debitis deleniti cupiditate illum voluptate incidunt sed magnam. Quod cumque tempore nesciunt facere inventore vitae sed unde, aliquid voluptates id sit reprehenderit delectus molestias tempora repellendus asperiores temporibus, facilis quaerat atque. Earum, saepe a aliquam numquam dolorem sapiente? Quibusdam odio optio nam eum sunt! Error modi cupiditate rerum? Minus tempora totam soluta molestias praesentium porro sunt id, reprehenderit magnam ipsam commodi numquam aspernatur optio, perspiciatis illum sequi eius in perferendis fugit suscipit aliquam possimus? Aliquid, quos obcaecati sapiente recusandae voluptatem, doloremque quasi earum debitis commodi excepturi ea modi quam velit, aliquam dignissimos maiores pariatur ducimus! Nulla asperiores et eligendi, quod dolor dicta dolores magnam dignissimos numquam vero quasi, qui molestiae consequuntur maiores. Libero ullam, dignissimos id saepe minima facere voluptatem! Hic illo necessitatibus ipsam eligendi ab, quasi quisquam tenetur consequatur expedita omnis repellat, iure aliquam molestiae vero, praesentium a excepturi optio. Ipsum, dolorum! Soluta, ipsa suscipit eos iste dicta aliquid culpa itaque laudantium incidunt aspernatur sed alias minus rerum fuga repellat est veniam officia necessitatibus voluptate cum maiores? Consequatur aspernatur architecto earum nostrum, ad molestiae rerum atque, illo laboriosam cupiditate maiores unde quia ullam voluptates modi autem eius! Illo voluptates fugiat harum veniam facere deleniti aliquid itaque architecto veritatis, a, nostrum quidem odio voluptatem perferendis esse expedita qui quod. Harum, perspiciatis. Ullam dolor adipisci mollitia consectetur at, voluptatibus minus voluptates eaque harum odit voluptatum tenetur!</p>
                    </div>
                </div>
                <div className="project-card">
                    <div className="project-card-front">
                        <div className="details2">
                            <h2>House Price Prediction</h2>
                            <p>Machine Learning</p>
                            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perferendis vero tenetur numquam error soluta quae ipsa asperiores distinctio vel corrupti?</p>
                        </div>
                    </div>
                    <div className="project-card-back">
                        <a className="project-card-title-link" href="https://mumbai-house-price-prediction-model-tttyy6ju4nbymldpjssi2e.streamlit.app/" target="_blank">
                            <h3>Mumbai House Price Prediction</h3>
                            <p>Machine Learning</p>
                        </a>
                        <p>Content</p>
                    </div>
                </div>
                <div className="project-card">
                    <div className="project-card-front">
                        <div className="details3">
                            <h2>Car Price Prediction</h2>
                            <p>Machine Learning</p>
                        </div>
                    </div>
                    <div className="project-card-back">
                        <a className="project-card-title-link" href="https://car-price-prediction-model-qtuqigsfq46xj2zydf5lpm.streamlit.app/" target="_blank">
                            <h3>Car Price Prediction</h3>
                            <p>Machine Learning</p>
                        </a>
                        <p>Content</p>
                    </div>
                </div>
            </div>
        </section>

        <section id="contact">
            <h2 className="section-title">Get In Touch</h2>
            <div className="contact-container glass-box">
                <form action="form.xlsx">
                    <div className="input-group">
                        <label for="name">Name</label>
                        <input id="name" type="text" placeholder="Enter Your Name" required/>
                    </div>
                    <div className="input-group">
                        <label for="gender">Gender</label>
                        <select id="gender" required>
                            <option value="" disabled selected hidden>Select Gender</option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                            <option value="other">Other</option>
                        </select>
                    </div>
                    <div className="input-group">
                        <label for="email">Email</label>
                        <input id="email" type="email" placeholder="Enter Your Email" required/>
                    </div>
                    <div className="input-group">
                        <label for="phone">Phone No.</label>
                        <input id="phone" type="tel" placeholder="Enter Mobile No."/>
                    </div>
                    <div className="input-group">
                        <label for="message">Message</label>
                        <textarea id="message" placeholder="Enter your message" rows="2"></textarea>
                    </div>
                    <button type="submit">Send Message</button>
                </form>
            </div>
        </section>
    </main>
    <footer className="glass-footer">
        <div className="social-links">
            <a href="https://www.linkedin.com/in/piyush-patel-239787298?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                target="blank">
                <img src="https://cdn-icons-png.flaticon.com/128/11389/11389505.png" alt="Linkedin"/>
            </a>
            <a href="https://github.com/piyush9026-del">
                <img src="https://cdn-icons-png.flaticon.com/128/270/270798.png" alt="Github"/>
            </a>
            <a href="https://www.instagram.com/piyushpatel6078/" target="blank">
                <img src="https://cdn-icons-png.flaticon.com/128/747/747562.png" alt="Instagram"/>
            </a>
            <a href="https://www.facebook.com/profile.php?id=100071043721388" target="blank">
                <img src="https://cdn-icons-png.flaticon.com/128/11389/11389462.png" alt="Facebook"/>
            </a>
        </div>
        <p>&copy; 2026 Piyush Patel</p>
    </footer>
    </>
  )
}
export default App