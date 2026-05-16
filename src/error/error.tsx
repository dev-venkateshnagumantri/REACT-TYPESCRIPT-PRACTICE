import { isRouteErrorResponse, useNavigate, useRouteError, type NavigateFunction } from "react-router-dom";

function ErrorDisplay(){
    const error = useRouteError();
    const navigate: NavigateFunction  = useNavigate();
    console.log(error);
    //Check if it's a response Error
    if (isRouteErrorResponse(error)) {
            return (
            <div>
                <h1>{error.status}</h1>
                <p>{error.statusText || error.data.message}</p>
            </div>
            );
        }

  //Check if it's a regular JavaScript Error
    if (error instanceof Error) {
        return (
        <div>
            <h1>Oops!</h1>
            <p>{error.message}</p>
        </div>
        );
    }
    return ( <div>
        <h2>Something went wrong.</h2>
        <button className="error-button" onClick={()=>navigate("/", {replace:true})}>Go to Home page</button>
    </div> );
}

export default ErrorDisplay;