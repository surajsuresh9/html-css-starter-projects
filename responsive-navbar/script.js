const allDivs = document.querySelectorAll('.color');
const allDropDown = document.querySelectorAll('.items ul');


for (let i = 0; i < allDivs.length; i++) {
    allDivs[i].addEventListener('click', () => {
        if (allDropDown[i].style.display === 'none' || allDropDown[i].style.display === '') {
            allDropDown[i].style.display = 'flex';
            for (let j = 0; j < allDivs.length; j++) {
                // hide others
                if (j !== i) {
                    allDropDown[j].style.display = 'none';
                }
            }
        } else {
            allDropDown[i].style.display = 'none';
        }
    });
}
