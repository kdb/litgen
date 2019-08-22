say_hello:
		composer install
		npm install
		gnome-terminal -- sh -c "php -S 0.0.0.0:8000 -t public/; sh"
		gnome-terminal -- sh -c "npm run watch; sh"