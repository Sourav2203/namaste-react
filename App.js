/**
 * 
 * <div id ="parent">
 *         <div id="child">
 *       <h1> i am h1 tag</h1>
 *        <h2> i m h2 tg</H2>
 * </div>
 * <div>
 * 
 * 
 * ReactElement(object)=Html(browser understand)
 */


const parent = React.createElement(
       "div",
        {id:"parent"},
        React.createElement("div", {id:"parent"},
        React.createElement("h1", {}, "i am an h1 tag")));


 console.log(parent);  //object

 const root = ReactDOM.createRoot(document.getElementById("root"));

  root.render(parent);