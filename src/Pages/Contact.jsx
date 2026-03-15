import React from 'react'
import ContactComp from '../Components/Contact/ContactComp'
import SEO from '../Components/Common/SEO'

const Contact = () => {
    return (
        <>
            <SEO title="Contact | K72 Agency" desc="This is Contact Page Our Website K72 Agency" />

            <ContactComp />
            <ContactComp />
        </>
    )
}

export default Contact