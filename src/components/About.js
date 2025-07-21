import UserClass from "./UserClass";
import React from "react";
import UserContext from "../utils/UserContext";

class About extends React.Component {
  constructor(props) {
    super(props);
    // console.log("Parent Constructor");
  }

  componentDidMount() {
    // console.log("Parent Mounted");
  }

  render() {
    // console.log("Parent Render");
    return (
      <div>
        <h1>About</h1>
        <h2>This is Namaste React</h2>
        <UserContext.Consumer>
          {({ loggedInUser }) => <h1>{loggedInUser}</h1>}
        </UserContext.Consumer>
        <UserClass name={"First"} location={"Delhi"} />
      </div>
    );
  }
}

export default About;

/*
  --- PARENT RENDER PHASE ---
  - Parent Constructor
  - Parent Render

      --- CHILD RENDER PHASE
    - First Child Constructor
    - First Child Render
    - Second Child Constructor
    - Second Child Render

    --- CHILD COMMIT PHASE
    - First Child Mounted
    - Second Child Mounted
  
  --- PARENT COMMIT PHASE --- 
  - Parent Mounted
*/
