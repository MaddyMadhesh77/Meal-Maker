import chefphoto from '../assets/chef-claude-icon.png';

export default function Header() {
    return (
        <header>
            <img src={chefphoto} alt="Meal maker" />
            <h1>Meal Maker</h1>
        </header>
    );
}