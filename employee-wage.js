// 1. CONSTANTS, VARIABLES & BASIC CONSTRUCTS

const WAGE_PER_HR = 20;
const IS_PART_TIME = 1;
const IS_FULL_TIME = 2;
const PART_TIME_HRS = 4;
const FULL_TIME_HRS = 8;
const MAX_DAYS = 20;
const MAX_HRS = 100;

// Arrow function to get daily hours based on attendance check
const getWorkHours = (empCheck) => {
  switch (empCheck) {
    case IS_PART_TIME:
      return PART_TIME_HRS;
    case IS_FULL_TIME:
      return FULL_TIME_HRS;
    default:
      return 0;
  }
};

// 2. LOOPS & STORING DATA IN ARRAY

let totalDays = 0;
let totalHours = 0;
let dailyWages = [];

// Run until 20 days OR 100 working hours are reached
while (totalDays < MAX_DAYS && totalHours < MAX_HRS) {
  totalDays++;
  let empCheck = Math.floor(Math.random() * 10) % 3;
  let hours = getWorkHours(empCheck);

  totalHours += hours;
  let wage = hours * WAGE_PER_HR;
  dailyWages.push(wage);
}

console.log("Daily Wages:", dailyWages);

// 3. ARRAY METHODS (reduce, map, filter, forEach)

// reduce
let totalWage = dailyWages.reduce((sum, wage) => sum + wage, 0);
console.log("Total Wage:", totalWage);

// map
let dailyHours = dailyWages.map((wage) => wage / WAGE_PER_HR);
console.log("Daily Hours:", dailyHours);

// filter
let fullTimeWages = dailyWages.filter((wage) => wage === 160);
console.log("Full-Time Days Count:", fullTimeWages.length);

// forEach
let dayWiseWageMap = new Map();
dailyWages.forEach((wage, index) => {
  dayWiseWageMap.set(index + 1, wage); // Key = Day number, Value = Wage
});

// 4. METHODS OF PRIMITIVES, NUMBERS & STRINGS

// Numbers: toFixed() formats decimals; Number.isNaN() checks invalid numbers
let averageWage = totalWage / totalDays;
let formattedAvg = averageWage.toFixed(2); // Temporary Number wrapper object used here

// Strings: Template literals, toUpperCase(), includes()
let summaryText = `employee earned ${totalWage} with avg ${formattedAvg}/day`;
console.log(summaryText.toUpperCase());
console.log("Has 'AVG'?", summaryText.toUpperCase().includes("AVG"));

// 5. MAP, SET & ITERABLES (for...of)

// Set
let uniqueWageTiers = new Set(dailyWages);
console.log("Unique Wage Amounts Earned:", [...uniqueWageTiers]);

// Iterables: Map and Set are iterable, so they work with for...of loops
console.log("Day-wise Wages from Map:");
for (let [day, wage] of dayWiseWageMap) {
  if (wage > 0) {
    console.log(`Day ${day}: ₹${wage}`);
  }
}

// 6. OBJECTS & DESTRUCTURING (Array & Object)

let dayRecords = [];

dayWiseWageMap.forEach((wage, day) => {
  dayRecords.push({
    day: day,
    hours: wage / WAGE_PER_HR,
    wage: wage,
  });
});

// Array destructuring: Get first and second record from array
let [firstDay, secondDay] = dayRecords;

// Object destructuring: Extract properties directly (with default value)
let { day, wage, bonus = 0 } = firstDay;
console.log(`First Day -> Day: ${day}, Wage: ${wage}, Bonus: ${bonus}`);

// 7. WEAKMAP & WEAKSET (Garbage Collection)

// WeakMap & WeakSet ONLY accept objects as keys/values and do not prevent garbage collection
let employee = { id: 101, name: "Vanshika" };

let employeeRoleMap = new WeakMap();
employeeRoleMap.set(employee, "Software Intern");

let activeEmployees = new WeakSet();
activeEmployees.add(employee);

console.log("Employee Role:", employeeRoleMap.get(employee));
console.log("Is Active?", activeEmployees.has(employee));

// If employee = null, JS automatically cleans it from WeakMap & WeakSet

// 8. OLD 'var' vs MODERN 'let'

if (true) {
  var oldVar = "I leak outside if-blocks (function-scoped)";
  let modernLet = "I stay inside this if-block (block-scoped)";
}
console.log(oldVar); // Works
// console.log(modernLet); // ReferenceError: modernLet is not defined