import React from "react";
import PropTypes from "prop-types";

function ErrorPage({ message }) {
    return (
        <section className="error-page">
            <h2>Ups!</h2>
            <p>{message}</p>
        </section>
    );
}

ErrorPage.propTypes = {
    message: PropTypes.string,
};

ErrorPage.defaultProps = {
    message: "Halaman nggak ada",
};

export default ErrorPage;
