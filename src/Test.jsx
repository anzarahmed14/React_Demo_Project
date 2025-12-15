const user = {
  name: 'Hedy Lamarr',
  imageUrl: 'https://i.imgur.com/yXOvdOSs.jpg',
  imageSize: 90,
};


export default function Test() {
    let content;
 const   isLoggedIn = false;


if (isLoggedIn) {
  content = <Admin />;
} else {
  content = <UserComponent />;
}
     return (
    <div>
      <h1>Welcome to my app</h1>
      <MyButton />
      <AboutPage/>
      <UserProfile/>
      <List/>

<div>
  {isLoggedIn ? (
    <Admin />
  ) : (
    <UserComponent />
  )}
</div>

<div>
  {content}
</div>


    </div>
  );
}
function MyButton() {
  return (
    <button>I'm a button</button>
  );
}
function AboutPage() {
  return (
    <>
      <h1>About</h1>
      <p>Hello there.<br />How do you do?</p>
    </>
  );
}

function UserProfile(){
  return (
    <>
      <h1>{user.name}</h1>
      <img
        className="avatar"
        src={user.imageUrl}
        alt={'Photo of ' + user.name}
        style={{
          width: user.imageSize,
          height: user.imageSize
        }}
      />
    </>
  );
}

function Admin(){
  return(<>Admin</>)
}
function UserComponent(){
  return(<>UserComponent</>)
}

function List(){

  const products = [
  { title: 'Cabbage', id: 1 },
  { title: 'Garlic', id: 2 },
  { title: 'Apple', id: 3 },
];

  const listItems = products.map(product =>
  <li key={product.id}>
    {product.title}
  </li>
);

return (
  <ul>{listItems}</ul>
);
}