import React from "react";

class UserClass extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      userInfo: {
        name: "Dummy",
        location: "Dummy",
        twitter_handle: "@Dummy",
        avatar_url: "https://dummy-photo.com",
      },
    };
  }

  async componentDidMount() {
    const data = await fetch("https://api.github.com/users/akshaymarch7");
    const json = await data.json();
    this.setState({
      userInfo: json,
    });
  }

  componentWillUnmount() {
    console.log("Component unmounted");
  }

  render() {
    const { name, location, twitter_username, avatar_url } =
      this.state.userInfo;
    return (
      <div className="user-card">
        <img className="user-img" src={avatar_url} />
        <h2>Name: {name}</h2>
        <h3>Location: {location}</h3>
        <h4>Contact: {twitter_username}</h4>
      </div>
    );
  }
}

export default UserClass;

/*
    --- MOUNTING CYCLE ---
    - Constructor (dummy)
    - Render (dummy)
        - <HTML Dummy>
    - componentDidMount
        - API CALL
        - this.setState -> State variables are updated

    --- UPDATE CYCLE --- 
    - Render (API Data)
        - <HTML API Data>
    - componentDidUpdate
*/
