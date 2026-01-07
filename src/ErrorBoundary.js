import { Component } from "react";

 
 class ErrorBoundary extends Component{
 constructor(props){
    super(props)
    this.state={
        hasError:false

    }
 }
static getDerivedStateFromError(){
return{hasError:true}
}

componentDidCatch(error,errorInfo){
    console.log(error);
    console.log(errorInfo);
}

render(){
   if(this.state.hasError==true){
    return (
    
    <h3>Value Should Not Be Less Than Zero</h3>
    
    )
   }
    
   return(
   <>
      <p>{this.props.children}</p>
   </>)
}


 }
 export default ErrorBoundary;