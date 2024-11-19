function Error({ statusCode, message }: { statusCode: number; message?: string }) {
    return (
        <div>
            <p>
                {statusCode
                    ? `An error ${statusCode} occurred on server`
                    : 'An error occurred on client'}
            </p>
            <p>{message}</p>
        </div>
    );
}

Error.getInitialProps = ({ res, err }: any) => {
    const statusCode = res ? res.statusCode : err ? err.statusCode : 404;
    return { statusCode, message: err.message };
};

export default Error;
