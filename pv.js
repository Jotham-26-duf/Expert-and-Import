
export function calculateEnergy(load, hours) {
  return load * hours;
}


export function batteryCapacity(energy, voltage, dod) {
  return (energy * 1.3) / (voltage * dod);
}


export function numberOfPanels(energy, panelPower, sunHours) {
  return energy / (panelPower * sunHours);
}

export function myname(firstname, lastname){

    return `My name is ${firstname} and my surname is ${lastname}`
}




















export function greeting(name, day){
    return `Hello ${name} and today is ${day}`
}














