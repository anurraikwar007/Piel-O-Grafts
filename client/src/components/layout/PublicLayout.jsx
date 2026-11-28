import React from 'react';import Navigation from './Navigation';import Footer from './Footer';
export default function PublicLayout({children}){return <><Navigation/><main>{children}</main><Footer/><a className="whatsapp" href="https://wa.me/919205589200" target="_blank" rel="noreferrer">WhatsApp <span>↗</span></a></>}
