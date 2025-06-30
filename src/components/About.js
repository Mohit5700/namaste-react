import User from "./User";
import UserClass from "./UserClass";
import React from "react";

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
        <UserClass name={"First"} location={"Delhi"} />
      </div>
    );
  }
}

// const About = () => {
//   return (
//     <div>
//       <h1>About</h1>
//       <h2>This is Namaste React</h2>
//       <UserClass
//         name={"Mohit Khandelwal (class component)"}
//         location={"Delhi (class component)"}
//       />
//     </div>
//   );
// };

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
