const tabs = document.querySelectorAll('.tab')
const panels = document.querySelectorAll('.panel')

// Tabs menu event listener

tabs.forEach((tab) => tab.addEventListener('click', onTabClick))

function onTabClick (e) {
    // Deactivate all tabs
    tabs.forEach((tab) => {
        tab.children[0].classList.remove(
            'border-softRed',
            'border-b-4',
            'md:border-b-0'
        )
    })
    //Hide all panels
    panels.forEach((panel) => panel.classList.add('hidden'))

    // Activate a new tab and panel based on target

    e.target.classList.add('border-softRed', 'border-b-4')
    const classString = e.target.getAttribute('data-target')

    document.getElementById('panels')
    .getElementsByClassName(classString)[0]
    .classList.remove('hidden')
}

const btn = document.getElementById('menu-btn')
const menu = document.getElementById('menu')
const logo = document.getElementById('logo')

//Hamburger button listener
btn.addEventListener('click', navToggle);

function navToggle (){
    btn.classList.toggle('open')
    menu.classList.toggle('flex')
    menu.classList.toggle('hidden')

    if(menu.classList.contains('flex')) {
        logo.setAttribute('src','./images/logo-bookmark-footer.svg')
    } else {
        logo.setAttribute('src','./images/logo-bookmark.svg')

    }
}

// Select all mobile menu links
const menuLinks = menu.querySelectorAll('a');

menuLinks.forEach(link => {
  link.addEventListener('click', () => {
    // Close the menu
    btn.classList.remove('open');
    menu.classList.remove('flex');
    menu.classList.add('hidden');

    // Restore the logo
    logo.setAttribute('src','./images/logo-bookmark.svg');
  });
});
