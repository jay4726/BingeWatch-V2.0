
import img1 from '../assets/images/support.png'
function Support(){
    return(
        <>
            {/* Welcome to our support page! */}
            <section className='support_sec'>
                <div className="container">
                    <div className="row">
                        <div className="col-lg-4" data-aos="fade-right" data-aos-duration="1500">
                            <h2 className="heading_title">Welcome to our <br/>support page!</h2>
                            <p className="heading_text pb-4">We're here to help you with any problems you may be <br/>having with our product.</p>
                            <div className="support_img mt-3">
                                <img src={img1} alt="" width={'100%'} />
                            </div>
                        </div>
                        <div className="col-lg-8" data-aos="fade-left" data-aos-duration="1500">
                            <div className="form mt-lg-0 mt-5">
                                <form action="">
                                    <div className="row">
                                        <div className="col-md-6">
                                            <div className="form_input">
                                                <label htmlFor="first_name">First Name</label>
                                                <input type="text" name="first_name" id="first_name" placeholder='Enter First Name' />
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="form_input">
                                                <label htmlFor="last_name">Last Name</label>
                                                <input type="text" name="last_name" id="last_name" placeholder='Enter Last Name' />
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="form_input">
                                                <label htmlFor="email">Email</label>
                                                <input type="email" name="email" id="email" placeholder='Enter Your Email' />
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="form_input">
                                                <label htmlFor="number">Phone Number</label>
                                                <input type="number" name="number" id="number" placeholder='Enter Your Number' />
                                            </div>
                                        </div>
                                        <div className="col-12">
                                            <div className="form_input">
                                                <label htmlFor="message">Message</label>
                                                <textarea name="message" id="message" rows={8} placeholder='Enter Your Message'></textarea>
                                            </div>
                                        </div>
                                        <div className="col-md-8">
                                            <div class="form_confirm ps-md-3">
                                                <div class="form_confirm text-start">
                                                    <input type="checkbox" name="" id="checkbox2" required/>
                                                    <label>I agree with Terms of Use and Privacy Policy</label>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-md-4">
                                            <div className="text-md-end text-center">
                                                <button className='sub_btn' type='submit'>Send Message</button>
                                            </div>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* Welcome to our support page! */}

            {/* Frequently Asked Questions */}
            <section className='faq_sec pb-0'>
                <div className="container">
                    <div className="common_top">
                        <div className="faq_title">
                            <h2 className="heading_title">Frequently Asked Questions</h2>
                            <p className="heading_text">Got questions? We've got answers! Check out our FAQ section to find answers to the most common questions about BingeWatch.</p>
                        </div>
                        <div className="">
                            <a href="/support">Ask a Question</a>
                        </div>
                    </div>
                    <div className="faq_qna">
                        <div className="faq_home accordion" id="accordionExample">
                            <div className="row">
                                <div className="col-lg-6" data-aos="fade-right" data-aos-duration="1500">
                                    <div className="row">
                                        <div className="col-12">
                                        <div className="accordion-item">
                                        <h2 className="accordion-header">
                                        <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                                        <span>01</span> What is BingeWatch?
                                        </button>
                                        </h2>
                                        <div id="collapseOne" className="accordion-collapse collapse show" data-bs-parent="#accordionExample">
                                        <div className="accordion-body">
                                            <p className="heading_text">BingeWatch is a streaming service that allows you to watch movies and shows on demand.</p>
                                        </div>
                                        </div>
                                        </div>
                                        </div>
                                        <div className="col-12">
                                            <div className="accordion-item">
                                            <h2 className="accordion-header">
                                            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                                            <span>02</span> How much does BingeWatch cost?
                                            </button>
                                            </h2>
                                            <div id="collapseTwo" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                            <div className="accordion-body">
                                                <p className="heading_text">BingeWatch is a streaming service that allows you to watch movies and shows on demand.</p>
                                            </div>
                                            </div>
                                            </div>
                                        </div>
                                        <div className="col-12">
                                            <div className="accordion-item">
                                                <h2 className="accordion-header">
                                                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                                                    <span>03</span> What content is available on BingeWatch?
                                                    </button>
                                                </h2>
                                                <div id="collapseThree" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                                    <div className="accordion-body">
                                                        <p className="heading_text">BingeWatch is a streaming service that allows you to watch movies and shows on demand.</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-12">
                                        <div className="accordion-item">
                                                <h2 className="accordion-header">
                                                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseFour" aria-expanded="false" aria-controls="collapseFour">
                                                    <span>04</span> How can I watch BingeWatch?
                                                    </button>
                                                </h2>
                                                <div id="collapseFour" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                                    <div className="accordion-body">
                                                        <p className="heading_text">BingeWatch is a streaming service that allows you to watch movies and shows on demand.</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-6" data-aos="fade-left" data-aos-duration="1500"> 
                                    <div className="row">
                                        <div className="col-12">
                                        <div className="accordion-item">
                                        <h2 className="accordion-header">
                                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseFive" aria-expanded="false" aria-controls="collapseFive">
                                        <span>05</span>How do I sign up for BingeWatch?
                                        </button>
                                        </h2>
                                        <div id="collapseFive" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                        <div className="accordion-body">
                                            <p className="heading_text">BingeWatch is a streaming service that allows you to watch movies and shows on demand.</p>
                                        </div>
                                        </div>
                                        </div>
                                        </div>
                                        <div className="col-12">
                                            <div className="accordion-item">
                                            <h2 className="accordion-header">
                                            <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseSix" aria-expanded="false" aria-controls="collapseSix">
                                            <span>06</span> What is the BingeWatch free trial?
                                            </button>
                                            </h2>
                                            <div id="collapseSix" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                            <div className="accordion-body">
                                                <p className="heading_text">BingeWatch is a streaming service that allows you to watch movies and shows on demand.</p>
                                            </div>
                                            </div>
                                            </div>
                                        </div>
                                        <div className="col-12">
                                            <div className="accordion-item">
                                                <h2 className="accordion-header">
                                                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseSeven" aria-expanded="false" aria-controls="collapseSeven">
                                                    <span>07</span> How do I contact BingeWatch customer support?
                                                    </button>
                                                </h2>
                                                <div id="collapseSeven" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                                    <div className="accordion-body">
                                                        <p className="heading_text">BingeWatch is a streaming service that allows you to watch movies and shows on demand.</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-12">
                                        <div className="accordion-item">
                                                <h2 className="accordion-header">
                                                    <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseEight" aria-expanded="false" aria-controls="collapseEight">
                                                    <span>08</span> What are the BingeWatch payment methods?
                                                    </button>
                                                </h2>
                                                <div id="collapseEight" className="accordion-collapse collapse" data-bs-parent="#accordionExample">
                                                    <div className="accordion-body">
                                                        <p className="heading_text">BingeWatch is a streaming service that allows you to watch movies and shows on demand.</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* Frequently Asked Questions */}

            {/* Free Trail */}
            <section className='free_trail_sec' data-aos="fade-left-in" data-aos-duration="1500">
                <div className="container">
                    <div className="free_trail">
                        <div className="common_top">
                            <div className="faq_title">
                                <h2 className="heading_title">Start your free trial today!</h2>
                                <p className="heading_text">This is a clear and concise call to action that encourages users to sign up for a free trial of BingeWatch.</p>
                            </div>
                            <div className="">
                                <a href="/Subscriptions">Start a Free Trail</a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            {/* Free Trail */}
        </>
    )
}

export default Support