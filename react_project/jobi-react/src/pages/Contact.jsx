import React from 'react';
import { Link } from 'react-router-dom';

const Contact = () => {
  return (
    <>
      {/* Inner Banner */}
      <div className="inner-banner-one position-relative pb-0">
        <div className="map-banner">
          <div className="gmap_canvas h-100 w-100">
            <iframe className="gmap_iframe h-100 w-100" src="https://maps.google.com/maps?width=600&amp;height=400&amp;hl=en&amp;q=dhaka collage&amp;t=&amp;z=12&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"></iframe>
          </div>
        </div>
        <img src="/images/shape/shape_02.svg" alt="" className="shapes shape_01" />
      </div> 
      {/* /.inner-banner-one */}

      {/* Contact Us */}
      <section className="contact-us-section pt-100 lg-pt-80">
        <div className="container">
          <div className="border-bottom pb-150 lg-pb-80">
            <div className="title-one text-center mb-70 lg-mb-40">
              <h2>Get in touch</h2>
            </div>
            <div className="row">
              <div className="col-xl-10 m-auto">
                <div className="row">
                  <div className="col-md-4">
                    <div className="address-block-one text-center mb-40 wow fadeInUp">
                      <div className="icon rounded-circle d-flex align-items-center justify-content-center m-auto"><img src="/images/icon/icon_57.svg" alt="" /></div>
                      <h5 className="title">Our Address</h5>
                      <p>1012 Pebda Parkway, Mirpur 2 <br />Dhaka, Bangladesh</p>
                    </div> 
                    {/* /.address-block-one */}
                  </div>
                  <div className="col-md-4">
                    <div className="address-block-one text-center mb-40 wow fadeInUp">
                      <div className="icon rounded-circle d-flex align-items-center justify-content-center m-auto"><img src="/images/icon/icon_58.svg" alt="" /></div>
                      <h5 className="title">Contact Info</h5>
                      <p>Open a chat or give us call at <br /><a href="tel:310.841.5500" className="call">310.841.5500</a></p>
                    </div> 
                    {/* /.address-block-one */}
                  </div>
                  <div className="col-md-4">
                    <div className="address-block-one text-center mb-40 wow fadeInUp">
                      <div className="icon rounded-circle d-flex align-items-center justify-content-center m-auto"><img src="/images/icon/icon_59.svg" alt="" /></div>
                      <h5 className="title">Live Support</h5>
                      <p>live chat service <br /><a href="#" className="webaddress">www.jobilivechat.com</a></p>
                    </div> 
                    {/* /.address-block-one */}
                  </div>
                </div>
              </div>
            </div>

            <div className="row">
              <div className="col-xl-9 m-auto">
                <div className="form-style-one mt-85 lg-mt-50 wow fadeInUp">
                  <form action="#" id="contact-form" data-toggle="validator">
                    <div className="messages"></div>
                    <div className="row controls">
                      <div className="col-sm-6">
                        <div className="input-group-meta form-group mb-30">
                          <label htmlFor="">Name*</label>
                          <input type="text" placeholder="Your Name*" name="name" required="required" data-error="Name is required." />
                          <div className="help-block with-errors"></div>
                        </div>
                      </div>
                      <div className="col-sm-6">
                        <div className="input-group-meta form-group mb-30">
                          <label htmlFor="">Email*</label>
                          <input type="email" placeholder="Email Address*" name="email" required="required" data-error="Valid email is required." />
                          <div className="help-block with-errors"></div>
                        </div>
                      </div>
                      <div className="col-12">
                        <div className="input-group-meta form-group mb-35">
                          <label htmlFor="">Subject (optional)</label>
                          <input type="text" placeholder="Write about the subject here.." name="subject" />
                        </div>
                      </div>
                      <div className="col-12">
                        <div className="input-group-meta form-group mb-35">
                          <textarea placeholder="Your message*" name="message" required="required" data-error="Please,leave us a message."></textarea>
                          <div className="help-block with-errors"></div>
                        </div>
                      </div>
                      <div className="col-12"><button className="btn-eleven fw-500 tran3s d-block">Send Message</button></div>
                    </div>
                  </form>
                </div> 
                {/* /.form-style-one */}
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* ./contact-us-section */}
    </>
  );
};

export default Contact;
