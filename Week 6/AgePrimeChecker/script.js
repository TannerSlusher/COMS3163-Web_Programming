function calculateAge(birthYear) {
    //const birthYear = Number(form.elements['birthYear'].value);

    return (new Date().getFullYear()-birthYear);
}

function isPrime(age){
    if(age <= 1)
    {
        return false;
    }

    for (let i = 2; i < age; i++)
        {
            if (age % i === 0) 
                return false;
        }

    
    return true;
}

function checkAgePrime()
{
    birthYear = document.getElementById('birthYear').value;
    currentYear = new Date().getFullYear();
    if(isNaN(birthYear) || birthYear < 1 || birthYear > currentYear)
    {
        alert("Please enter a valid birth year.");
        return 0;
    }
    birthYear = Number(birthYear);
    age = Number(calculateAge(birthYear));
    primeBool = Boolean(isPrime(age));
    
    if(primeBool == true)
        alert("Your age is: " + age + "\n" + age + " is a Prime number.");
    else
        alert("Your age is: " + age + "\n" + age + " is NOT a Prime number.");
}