
// var splChars = escapeRegExp ("*+?^\-${}()|[]\\:;'\"<>~`@#$%&_=/?");
//var splChars = escapeRegExp ("+?^$|\\:;\"<>~@#$%&_=/?");

var splChars;

function setRegExp (str)
{
	splChars = escapeRegExp (str); 
} 

function escapeRegExp(string) {
  return string.replace(/[.*+?^\-$`{}()|[\]\\]/g, '\\$&'); 
}

// Function to replace start and end tags where the start and end tag are the same. Example: ** and ** for bold.
// odd instance is the start tag and even instance is the end tag
function replaceOddEvenStrings (mainStr, subStr, oddStr, evenStr)
{
  var subStrPos = mainStr.indexOf (subStr); 
  var counter=0;
  
    while (subStrPos >= 0) // the loop checks each instane of subStr. If there's no subStr, the loop fails.
      {
		if (counter%2 == 0)
		{
			mainStr = mainStr.replace (subStr, oddStr);
			subStrPos = mainStr.indexOf (subStr, subStrPos+oddStr.length+1);
		}
		else 
		{
			mainStr = mainStr.replace (subStr, evenStr);
			subStrPos = mainStr.indexOf (subStr, subStrPos+evenStr.length+1);
		}
		counter++;
		
	}
	return mainStr;
}
	
// function to reset Bold markdown markers
function resetBoldMarkers (string)
{
	string = string.replaceAll ("!~!", "**");
	string = string.replaceAll ("~!~", "**");

	return string;
}

// function to reset Code markdown markers
function resetCodeMarkers (string)
{
	string = string.replaceAll ("~~!!~~", "```");
	string = string.replaceAll ("!!~~!!", "```");

	return string;
}
	
// function to replace all instances of subStr with newStr, but ignore text in bold
function custIgnoreTextInBoldReplaceAll (mainStr, subStr, newStr)
  {
  	mainStr = replaceOddEvenStrings(mainStr, "**", "!~!", "~!~");
	  
  	var startPrev = 0; // var to indicate the position of first startTag to the left of substrPos in mainStr
  	var endPrev = mainStr.length; // var to indicate the position of first endTag to the right of substrPos in mainStr
  	var arrTags = [["<b>","</b>"], ["<strong>","</strong>"], ["!~!","~!~"]];
	
  	tempStr = mainStr;
  	resultStr = "";
	
  	//var substrPos = mainStr.indexOf (subStr); // var to indicate the first instance of subStr in mainStr
	var substrPos;
	if (document.getElementById("chkCase").checked == false)
	{
		substrPos = mainStr.toLowerCase().indexOf (subStr.toLowerCase());
	}
	else
	{
		substrPos = mainStr.indexOf (subStr);
	}
	
	
	if (substrPos < 0) //if the subStr doesn't exist, return the same mainString
	{
		return mainStr;
	}
	
  	tempStrLeft = mainStr;
  	tempStrRight="";

      while (substrPos >= 0) // the loop checks each instane of subStr. If there's no subStr, the loop fails.
        {
		  
	  	
  	  	tempStrRight = tempStrLeft.substring (substrPos+subStr.length, tempStr.length);
  		tempStrLeft = tempStrLeft.substring (startPrev, substrPos);
		
  		tagFound = false;
  		for (i=0; i<arrTags.length; i++)
  		{
  			if (tempStrLeft.indexOf (arrTags[i][0]) >= 0 )
  			{
  			tempResultStr = tempStrLeft + subStr;
  			tagFound=true;
  			}
		
  		}// end for
		
	
  		if (tagFound == false)
  		{
  			tempResultStr = tempStrLeft + newStr;
  		}
		
  		resultStr = resultStr + tempResultStr;
		
		if (document.getElementById("chkCase").checked == false)
		{
			substrPos = tempStrRight.toLowerCase().indexOf (subStr.toLowerCase());
		}
		else
		{
			substrPos = tempStrRight.indexOf (subStr);
		}
		 
  		tempStrLeft = tempStrRight;
        
        }

      return resetBoldMarkers(resultStr+tempStrRight);
    
  }
  
function custIgnoreTextInBoldReplaceAll (mainStr, subStr, newStr)
  {
  	mainStr = replaceOddEvenStrings(mainStr, "**", "!~!", "~!~");
	  
  	var startPrev = 0; // var to indicate the position of first startTag to the left of substrPos in mainStr
  	var endPrev = mainStr.length; // var to indicate the position of first endTag to the right of substrPos in mainStr
  	var arrTags = [["<b>","</b>"], ["<strong>","</strong>"], ["!~!","~!~"]];
	
  	tempStr = mainStr;
  	resultStr = "";
	
  	//var substrPos = mainStr.indexOf (subStr); // var to indicate the first instance of subStr in mainStr
	var substrPos;
	if (document.getElementById("chkCase").checked == false)
	{
		substrPos = mainStr.toLowerCase().indexOf (subStr.toLowerCase());
	}
	else
	{
		substrPos = mainStr.indexOf (subStr);
	}
	
	
	if (substrPos < 0) //if the subStr doesn't exist, return the same mainString
	{
		return mainStr;
	}
	
  	tempStrLeft = mainStr;
  	tempStrRight="";

      while (substrPos >= 0) // the loop checks each instane of subStr. If there's no subStr, the loop fails.
        {
		  
	  	
  	  	tempStrRight = tempStrLeft.substring (substrPos+subStr.length, tempStr.length);
  		tempStrLeft = tempStrLeft.substring (startPrev, substrPos);
		
  		tagFound = false;
  		for (i=0; i<arrTags.length; i++)
  		{
  			if (tempStrLeft.indexOf (arrTags[i][0]) >= 0 )
  			{
  			tempResultStr = tempStrLeft + subStr;
  			tagFound=true;
  			}
		
  		}// end for
		
	
  		if (tagFound == false)
  		{
  			tempResultStr = tempStrLeft + newStr;
  		}
		
  		resultStr = resultStr + tempResultStr;
		
		if (document.getElementById("chkCase").checked == false)
		{
			substrPos = tempStrRight.toLowerCase().indexOf (subStr.toLowerCase());
		}
		else
		{
			substrPos = tempStrRight.indexOf (subStr);
		}
		 
  		tempStrLeft = tempStrRight;
        
        }

      return resetBoldMarkers(resultStr+tempStrRight);
    
  }
  

// function to replace first instances of subStr with newStr, but ignore text in bold
function custReplaceIgnoreTextInMarkers (mainStr, subStr, newStr, arrTags)
  {
    //mainStr = replaceOddEvenStrings(mainStr, "**", "!~!", "~!~");
	
	
var startPrev = 0; // var to indicate the position of first startTag to the left of substrPos in mainStr
var endPrev = mainStr.length; // var to indicate the position of first endTag to the right of substrPos in mainStr
//var arrTags = [["<b>","</b>"], ["<strong>","</strong>"], ["!~!","~!~"]];

tempStr = mainStr;
resultStr = "";

/*
//var substrPos = mainStr.indexOf (subStr); // var to indicate the first instance of subStr in mainStr
var substrPos;
if (document.getElementById("chkCase").checked == false)
{
	substrPos = mainStr.toLowerCase().indexOf (subStr.toLowerCase());
}
else
{
	substrPos = mainStr.indexOf (subStr);
}
*/

substrPos = mainStr.indexOf (subStr);
if (substrPos < 0) //if the subStr doesn't exist, return the same mainString
{
	return mainStr;
}

tempStrLeft = mainStr;
tempStrRight="";

  while (substrPos >= 0) // the loop checks each instane of subStr. If there's no subStr, the loop fails.
    {
	  
  	
  	tempStrRight = tempStrLeft.substring (substrPos+subStr.length, tempStr.length);
	tempStrLeft = tempStrLeft.substring (startPrev, substrPos);
	
	tagFound = false;
	for (i=0; i<arrTags.length; i++)
	{
		if (tempStrLeft.indexOf (arrTags[i][0]) >= 0)
		{
		tempResultStr = tempStrLeft + subStr;
		tagFound=true;
		}
	
	}// end for
	

	if (tagFound == false)
	{
		tempResultStr = tempStrLeft + newStr;
		resultStr = resultStr + tempResultStr;
		break;
	}
	
	resultStr = resultStr + tempResultStr;
	
	//substrPos = tempStrRight.indexOf (subStr); 
	/*
	if (document.getElementById("chkCase").checked == false)
	{
		substrPos = tempStrRight.toLowerCase().indexOf (subStr.toLowerCase());
	}
	else
	{
		substrPos = tempStrRight.indexOf (subStr);
	}
	*/
	substrPos = tempStrRight.indexOf (subStr);
	tempStrLeft = tempStrRight;
	
      
    }
	
	resultStr = resultStr+tempStrRight;
	//resultStr = resetBoldMarkers (resultStr);
	//resultStr = resetCodeMarkers (resultStr);

  return resultStr;
    
  }
  
  
function custReplaceAllIgnoreTextInMarkers (mainStr, subStr, newStr, arrTags)
  {
  	//mainStr = replaceOddEvenStrings(mainStr, "**", "!~!", "~!~");
	  
  	var startPrev = 0; // var to indicate the position of first startTag to the left of substrPos in mainStr
  	var endPrev = mainStr.length; // var to indicate the position of first endTag to the right of substrPos in mainStr
  	//var arrTags = [["<b>","</b>"], ["<strong>","</strong>"], ["!~!","~!~"]];
	
  	tempStr = mainStr;
  	resultStr = "";
	
  	//var substrPos = mainStr.indexOf (subStr); // var to indicate the first instance of subStr in mainStr
	var substrPos;
	substrPos = mainStr.indexOf (subStr);
	
	
	if (substrPos < 0) //if the subStr doesn't exist, return the same mainString
	{
		return mainStr;
	}
	
  	tempStrLeft = mainStr;
  	tempStrRight="";

      while (substrPos >= 0) // the loop checks each instane of subStr. If there's no subStr, the loop fails.
        {
  	  	tempStrRight = tempStrLeft.substring (substrPos+subStr.length, tempStr.length);
  		tempStrLeft = tempStrLeft.substring (startPrev, substrPos);
		
  		tagFound = false;
  		for (i=0; i<arrTags.length; i++)
  		{
  			if (tempStrLeft.indexOf (arrTags[i][0]) >= 0 && tempStrRight.indexOf (arrTags[i][1]) >= 0  )
  			{
  			tempResultStr = tempStrLeft + subStr;
  			tagFound=true;
			break;
  			}
		
  		}// end for
		
	
  		if (tagFound == false)
  		{
  			tempResultStr = tempStrLeft + newStr;
  		}
		
  		resultStr = resultStr + tempResultStr;
		/*
		if (document.getElementById("chkCase").checked == false)
		{
			substrPos = tempStrRight.toLowerCase().indexOf (subStr.toLowerCase());
		}
		else
		{
			substrPos = tempStrRight.indexOf (subStr);
		}
		*/
		
		substrPos = tempStrRight.indexOf (subStr);
		 
  		tempStrLeft = tempStrRight;
        
        }

		resultStr = resultStr+tempStrRight;
		//resultStr = resetBoldMarkers (resultStr);
		//resultStr = resetCodeMarkers (resultStr);
    
	return resultStr;
  }
  
  
function resetBoldMarkers (string, boldStartTag, boldEndTag)
{
string = string.replaceAll (boldStartTag, "**");
string = string.replaceAll (boldEndTag, "**");

return string;
}

function resetCodeMarkers (string, codeStartTag, codeEndTag)
{
string = string.replaceAll (codeStartTag, "```");
string = string.replaceAll (codeEndTag, "```");

return string;
}


function findRowWithout(array, str1, str2) {
  // Initialize the index of the row that doesn't contain XX or YY.
  let index = -1;

  // Iterate over the array.
  for (let i = 0; i < array.length; i++) {
    // Check if the row doesn't contain XX or YY.
    if (!array[i].includes(str1) && !array[i].includes(str2)) {
      // If the row doesn't contain XX or YY, update the index.
      index = i;
      break;
    }
  }
  
  if (index == -1)
  {
	   for (let i = 0; i < array.length; i++) {
		   
	 	  if (array[i].includes(str2))
	 	  {
	  		  index = i;
			  break;
	 	  }
		  
	 	  if (array[i].includes(str1))
	 	  {
	  		  index = i;
			  break;
	 	  }
		  
	   }
	   
	  
  }

  return index;
}


function valueExistsInArray(array, value) {
  // Check if the value exists in the array.
  for (let i = 0; i < array.length; i++) {
    if (array[i].indexOf (value) > -1) {
      // If the value exists, return its index.
      return i;
    }
  }

  // If the value does not exist, return -1.
  return -1;
}






function findDupValues (array, value)
{
	dupVars = [];
	
	for (let i=0; i< array.length;i++)
	{
		if (value === array[i][1] )
		{
			dupVars.push(array[i][0]);
		}
	}
	
	return dupVars;
}

function arrayToCommaSeparatedString(array) {
  // Create a string variable to store the output.
  let commaSeparatedString = "";

  // Iterate over the array and append each element to the string, separated by a comma.
  for (let item of array) {
    commaSeparatedString += item + ",";
  }

  // Remove the last comma.
  commaSeparatedString = commaSeparatedString.slice(0, -1);

  return commaSeparatedString;
}

// sort by ascending order
function sortArrayLenValues(array) {
   sortedArray = [];

  // Create a dictionary to store the rows, keyed by the length of the string in the second column.
  rowsByLength = {};
  for (var i = 0; i < array.length; i++) {
    var row = array[i];
    var length = row[1].length;
    rowsByLength[length] = rowsByLength[length] || [];
    rowsByLength[length].push(row);
  }

  // Iterate over the dictionary, sorting each row by the value of the string in the second column.
  for (var length in rowsByLength) {
    rowsByLength[length].sort(function(a, b) {
      return a[1] < b[1] ? -1 : a[1] > b[1] ? 1 : 0;
    });
  }

  // Concat the rows back into the original array.
  for (var length in rowsByLength) {
    sortedArray = sortedArray.concat(rowsByLength[length]);
  }

  // Return the sorted array

  return sortedArray;
}


function sortByStrLength(arr) {
  // Use the sort method with a custom compare function
  return arr.sort((a, b) => b.length - a.length);
}

function sortByStrLengthAsc(arr) {
  // Use the sort method with a custom compare function
  return arr.sort((a, b) => a.length - b.length);
}


function extractSubstring(mainString, startString, endString) {
  // Find the starting and ending indices of the substring
  const startIndex = mainString.indexOf(startString);
  const endIndex = mainString.lastIndexOf(endString);

  // Check if both substrings are found and in the correct order
  if (startIndex !== -1 && endIndex !== -1 && startIndex < endIndex) {
    // Extract the substring excluding the start and end strings
    return mainString.substring(startIndex + startString.length, endIndex);
  } else {
    // Return undefined if either substring is not found or incorrect order
	  return mainString;
  }
}


function removeSubstring(str, subStr) {
  // Use String.prototype.indexOf to find the first index of the substring
  const index = str.indexOf(subStr);

  // If the substring is found (index is not -1), return a new string
  // with the substring removed
  if (index !== -1) {
    return str.slice(0, index) + str.slice(index + subStr.length);
  }

  // If the substring is not found, return the original string
  return str;
}
    
function removeAllSubstrings(fullString, substring) {
  let newString = fullString;
  let index = fullString.indexOf(substring);

  while (index !== -1) {
    newString = newString.replace(substring, '');
    index = newString.indexOf(substring);
  }

  return newString;
}


function replaceAngleBrackets(text) {
    var tt = text.replace(/</g, "&lt;").replace(/>/g, "&gt;");
    tt = tt.replace(/ /g, "&nbsp;");
    tt = tt.replace(/(?:\r\n|\r|\n)/g, "<br>");
    return tt;
}


// function to get values of variables in an array
function getVarNamesValues (varText)
{
    var dbl_array=["",""];
    var temp="";
    var str_var_name_start_marker="{% setvar ";
    var str_var_name_end_marker=" %}"
    var str_var_value_start_marker="{%"
    
	lines = varText.split('\n');
  	
	dbl_array.pop();
	dbl_array.pop();
    //loop to add variable names and values to a double array
    for (var i = 0; i < lines.length; i++) {
  	  if (lines[i].includes(str_var_name_start_marker, 0))
  	  {
  		  var var_name_start_index = lines[i].indexOf(str_var_name_start_marker)+str_var_name_start_marker.length;
		  
		  
		  var varStr = "{{"+ lines[i].substring(lines[i].indexOf(str_var_name_start_marker)+str_var_name_start_marker.length, lines[i].indexOf(str_var_name_end_marker))+"}}";
		  var descStr =  lines[i].substring(lines[i].indexOf(str_var_name_end_marker) + str_var_name_end_marker.length, lines[i].indexOf (str_var_value_start_marker, var_name_start_index));
		  dbl_array.push ([varStr, descStr]); 
		  
      }
    }
	
	return dbl_array;
}

//function to get value of a particular variable. 
function getVarByValue (array, value)
{
	
	for (let i=array.length; i>0; i--) 
	{
		if (array[i-1][0] === "{{" + value + "}}")
		{
			return array[i-1][1];
		}
		
		
	}
	return "";
}


//function to get all substrings that are enclosed between startMarker and endMarker
function findSubstringsEnclosedIn(string, startMarker, endMarker) {
	
  // Create an empty array to store the substrings.
  const substrings = [];

  // Find the starting index of the first substring.
  let startIndex = string.indexOf(startMarker);

  // While there is a starting index...
  while (startIndex !== -1) {
    // Find the ending index of the substring.
    const endIndex = string.indexOf(endMarker, startIndex);

    // If there is an ending index, add the substring to the array.
    if (endIndex !== -1) {
		 if (!substrings.includes(string.substring(startIndex + startMarker.length, endIndex))) {
			 
      	   	substrings.push(string.substring(startIndex + startMarker.length, endIndex));
  		}
    }

    // Update the starting index to find the next substring.
    startIndex = string.indexOf(startMarker, endIndex + endMarker.length);
  }

  // Return the array of substrings.
  return substrings;

	
}


// function to replace a value with its variable
function replaceDescWithVar(myArray) {
  for (let i = 0; i < myArray.length; i++) {
    let key = myArray[i][0];
    let description = myArray[i][1];
    for (let j = 0; j < myArray.length; j++) {
      if (i !== j) {
        let searchStr = key;
        let replaceStr = myArray[j][1];
		
		if (replaceStr.match (searchStr) || replaceStr.indexOf (searchStr) > 0)
		{
			myArray[j][1] = replaceStr.replace (searchStr, description);
		}
      }
    }
    
  }
  return myArray;
}

// Custom function to replace all instances of subStr with newStr
function custReplaceAll (mainStr, subStr, newStr)
  {
  	var startPrev = 0; // start position to find the subStr
  	var endPrev = mainStr.length; // end position to find subStr
		
  	tempStr = mainStr; //tempstring to hold mainStr
  	resultStr = ""; //b default, resultStr is empty
  	 
	var substrPos; // var to indicate the first instance of subStr in mainStr
	/*
	if (chkCase == false)
	{
		substrPos = mainStr.toLowerCase().indexOf (subStr.toLowerCase());
	}
	else
	{
		substrPos = mainStr.indexOf (subStr);
	}
	*/
	substrPos = mainStr.indexOf (subStr);
	if (substrPos < 0) //if the subStr doesn't exist, return the same mainString
	{
		return mainStr;
	}
	
	//continue if subStr exists in mainStr
  	tempStrLeft = mainStr;
  	tempStrRight="";

    while (substrPos >= 0) // the loop checks each instane of subStr. If there's no subStr, the loop fails.
    {
  		tempStrRight = tempStrLeft.substring (substrPos+subStr.length, tempStr.length);
		tempStrLeft = tempStrLeft.substring (startPrev, substrPos);
		tempResultStr = tempStrLeft + newStr;
		resultStr = resultStr + tempResultStr;
	
		/*
		if (chkCase == false)
		{
			substrPos = tempStrRight.toLowerCase().indexOf (subStr.toLowerCase());
		}
		else
		{
			substrPos = tempStrRight.indexOf (subStr);
		}
		*/
		
		substrPos = tempStrRight.indexOf (subStr);
  		tempStrLeft = tempStrRight;
    
     } // end of while (substrPos >= 0)

      return resultStr+tempStrRight;
    
  }

// Custom function to replace first instance of subStr with newStr. chkCase indicates if the search should be case sensitive.
function custReplace (mainStr, subStr, newStr)
  {
  	var startPrev = 0; // start position
  	var endPrev = mainStr.length; // end position
		
  	tempStr = mainStr;
  	resultStr = ""; //result string
	
	var substrPos; // var to indicate the first instance of subStr in mainStr
	/*
	if (chkCase == false)
	{
		substrPos = mainStr.toLowerCase().indexOf (subStr.toLowerCase());
	}
	else
	{
		substrPos = mainStr.indexOf (subStr);
	}
	*/
	substrPos = mainStr.indexOf (subStr);
	
	if (substrPos < 0) //if the subStr doesn't exist, return the same mainString
	{
		return mainStr;
	}
	
	//continue if custIgnoreTextInMarkerssubStr exists in mainStr
  	tempStrLeft = mainStr;
  	tempStrRight="";

  	tempStrRight = tempStrLeft.substring (substrPos+subStr.length, tempStr.length);
	tempStrLeft = tempStrLeft.substring (startPrev, substrPos);
	tempResultStr = tempStrLeft + newStr;
	
	
	resultStr = resultStr + tempResultStr;
	/*
	if (chkCase == false)
	{
		substrPos = tempStrRight.toLowerCase().indexOf (subStr.toLowerCase());
	}
	else
	{
		substrPos = tempStrRight.indexOf (subStr);
	}
	*/
	
	substrPos = tempStrRight.indexOf (subStr);
	tempStrLeft = tempStrRight;


    return resultStr+tempStrRight;
  }


// Split a string with more than 75 chars into multiple lines
function splitStringIntoLines(str) {
  const maxLength = 75 - spaceIndent.value;
  const spaceCount = countLeadingSpaces(str);

  str = str.trim();
  const words = str.split(' ');
  let lines = [];
  let currentLine = '';

  currentLine = createSpaces(spaceCount);

  for (let i = 0; i < words.length; i++) {
    const word = words[i];

    if (currentLine.length + word.length + 1 <= maxLength) {
      currentLine += (currentLine.trim() === '') ? word : ' ' + word;
    } else {
      lines.push(
          createSpaces(spaceIndent.value) + '"' +
          escapeSpecialCharacters(currentLine) + ' "');
      currentLine = word;
    }
  }


  if (currentLine !== '') {
    lines.push(
        createSpaces(spaceIndent.value) + '"' +
        escapeSpecialCharacters(currentLine) + '\\n"');
  }
  return lines.join('\n');
}


// Insert a substring into a parent string at a particular position
function insert(str, pos, strToInsert) {
  return str.slice(0, pos) + strToInsert + str.slice(pos);
}


// Count number of leading spaces in a string
function countLeadingSpaces(str) {
  var pos = 0;
  var count = 0;
  while (pos < str.length && str[pos] === ' ') {
    pos++;
    count++;
  }
  return count;
}


// Add specified number of leading spaces to a string
function createSpaces(count) {
  var spaceString = '';
  for (i = 0; i < count; i++) {
    spaceString += ' ';
  }
  return spaceString;
}


// Replace the last instance of a substring in a string with the specified string
function replaceLast(find, replace, str) {
  let pos = str.lastIndexOf(find);
  if (pos === -1) {
    return str;
  }
  return str.slice(0, pos) + replace + str.slice(pos + find.length);
}

function escapeSpecialCharacters(str) {
  return str.replace(/["\\]/g, '\\$&');
}



function copyToClipboard(text) {
  const textField = document.createElement('textarea');
  textField.textContent = text;
  document.body.appendChild(textField);
  textField.select();

  
document.execCommand('copy');
  document.body.removeChild(textField);
}



  function countOccurrencesToLeftOfPosition(fullString, substring, position) {
    let count = 0;

    for (let i = 0; i < position; i++) {
      if (fullString.substr(i, substring.length) === substring) {
        count++;
      }
    }

    return count;
  }
  
  
  function countOddOccurrences(fullString, substring) {
    let count = 0;
    let index = fullString.indexOf(substring);

    while (index !== -1) {
      if (count % 2 === 1) {
        count++;
      }

      index = fullString.indexOf(substring, index + substring.length);
    }

    return count;
  }
  
  function countOccurrences(fullString, substring) {
    let count = 0;
    let index = fullString.indexOf(substring);

    while (index !== -1) {
      count++;
      index = fullString.indexOf(substring, index + substring.length);
    }

    return count;
  }
  
  function isEncInTag (mainStr, substr, index, tag)
  {

  tempStrLeft = mainStr;
  tempStrRight="";
  
  tempStrRight = mainStr.substring (index+substr.length, mainStr.length);
  tempStrLeft = mainStr.substring (0, index);
  
  if (tag[0] === tag[1])
  {
	  if (countOccurrences(tempStrLeft, tag[0]) % 2 === 0 && countOccurrences(tempStrRight, tag[0]) % 2 === 0)
	  {
		  return false;
	  }
	  else
	  {
		  return true;
	  }
  }
  else
  {
  	
	  

	  numLOpenTags = countOccurrences(tempStrLeft, tag[0]);
	  numLCloseTags = countOccurrences(tempStrLeft, tag[1]);

	  numROpenTags = countOccurrences(tempStrRight, tag[0]);
	  numRCloseTags = countOccurrences(tempStrRight, tag[1]);

	  if ( numLOpenTags == numLCloseTags && numROpenTags == numRCloseTags)
	  {
		  return false;
	  }
	  else
	  {
		  return true;
	  }

}

  }
  
  
  // Create a helper function to check if a substring is enclosed in bold tags
  function isEnclosedInTag(str, substr, index, tag) {
    // Find the indices of the opening and closing tags
    //let openTag = str.lastIndexOf(tag, index);
   // let closeTag = str.indexOf(tag, index + tag.length);
 
   

    if (tag[0] === tag[1])
	{
		
	    openTag = str.lastIndexOf(tag[0], index);
	    closeTag = str.indexOf(tag[1], index);
	    prevCloseTag = str.lastIndexOf(tag[0], openTag-tag[0].length);
		
		let numOfTags = countOccurrencesToLeftOfPosition (str, tag, openTag);
		let orphan = numOfTags % 2;
		
		  // Return true if the substring is between the tags
		  return openTag > -1 && closeTag > -1 && orphan == 0 && openTag < index && closeTag > index;
	}
	else
	{
	    openTag = str.lastIndexOf(tag[0], index);
	    closeTag = str.indexOf(tag[1], index);
	    prevCloseTag = str.lastIndexOf(tag[1], openTag);
		
     	// Return true if the substring is between the tags
     	return openTag > -1 && closeTag > -1 && prevCloseTag < openTag && openTag < index && closeTag > index && openTag < closeTag;
		
	}
  }


function isEnclosedInMarkdown(str, substr, index, tag) {
  // Find the indices of the opening and closing tags
  let openTag = str.lastIndexOf(tag, index);
  let closeTag = str.indexOf(tag, index);
let prevCloseTag = str.lastIndexOf(tag, openTag-tag.length);

let numOfTags = countOccurrencesToLeftOfPosition (str, tag, openTag);
let orphan = numOfTags % 2;

  // Return true if the substring is between the tags
  return openTag > -1 && closeTag > -1 && orphan == 0 && openTag < index && closeTag > index;
}

function removeMatchingValues(arr1, arr2) {
  const valuesToRemove = new Set(arr2); // Create a Set for faster lookups

  return arr1.filter(value => !valuesToRemove.has(value)); // Filter arr1 using the Set
}




function regexReplace(fullStr, regex, arrTags, substring, replaceString, chkPlural)
{
	return fullStr.replace(regex, function (match, index) {
    // Check if the match is enclosed in HTML <b> or Markdown ** tags
		
	  var found=false;
	  for (l=0; l< arrTags.length; l++)
	  {
		  
	  	  if (isEncInTag(fullStr, substring, index, arrTags[l]))
		  {
			   found=true;
			   break;
  	      }
  	   } //for loop
	  
	  
	  if (found==true)
	  {
	  	 return match;
	  }
	  else
	  {
		  if ( chkPlural == false)
		  {
		  	return replaceString;
		  }
		  else
		  {
		  	return replaceString+"s";
		  }
	  	
	  }
	  });
}

function escapeString (escapeSubstring)
{
    //escapedSubstring = "(?<!" + splChars + ")" + escapedSubstring +"(?![" + splChars + "])";
    escapedSubstring = "\\b(?<!" + splChars + ")" + escapedSubstring +"\\b(?![" + splChars + "])";
	// escapedSubstring = "\\b(?<!\\S)" + escapedSubstring +"\\b(?![" + splChars + "])";

    return escapedSubstring;
}

function replaceSubString(fullString, substring, replaceString, caseSense,  arrTags, arrMarkers, chkPlural, chkPartial) {
  // Create a regular expression to match the substring. 
	let escapedSubstring;

    if (chkPlural == true)
	{
		escapedSubstring = escapeRegExp(substring+"s");
	}
    else
        {
	escapedSubstring = escapeRegExp(substring);
            }
	
	
	let regex;
	// /(^|\W).   (\W|$)
	//escapedSubstring = "\\b" + escapedSubstring + "\\b(?!-)";
	if (chkPartial == false)
	{
		//escapedSubstring = "(?<!" + splChars + ")" + escapedSubstring +"(?![" + splChars + "])";
        //escapedSubstring = "\\b(?<!" + splChars + ")" + escapedSubstring +"\\b(?![" + splChars + "])";
		// escapedSubstring = "\\b(?<!\\S)" + escapedSubstring +"\\b(?![" + splChars + "])";
        escapedSubstring = escapeString (escapeSubstring);
	}
	
	if (caseSense == true)
	{
		   regex = new RegExp(escapedSubstring, "g");
	}
	else
	{
		  regex = new RegExp(escapedSubstring, "gi");
	}
	
	var fullStr = fullString;
	
  // Loop through the matches of the regex
  fullStr = regexReplace(fullStr, regex, arrTags, substring, replaceString, false);


	
	
	if (chkPlural == true)
	{
		escapedSubstring = escapeRegExp(substring+"s");
		//escapedSubstring = "\\b" + escapedSubstring;
		if (chkPartial == false)
		{

            //escapedSubstring = "(?<!" + splChars + ")" + escapedSubstring +"(?![" + splChars + "])";
			//escapedSubstring = "\\b(?<!" + splChars + ")" + escapedSubstring +"\\b(?![" + splChars + "])";
			// escapedSubstring = "\\b(?<!\\S)" + escapedSubstring +"\\b(?![" + splChars + "])";
            escapedSubstring = escapeString (escapeSubstring);
		
		}
		
		
		if (caseSense == true)
		{
			   regex = new RegExp(escapedSubstring, "g");
		}
		else
		{
			  regex = new RegExp(escapedSubstring, "gi");
		}
	    fullStr = regexReplace(fullStr, regex, arrTags, substring, replaceString, true);
		
		
	}
	

	return fullStr;
}



function replaceSubStringOnce(fullString, substring, replaceString, caseSense,  arrTags, arrMarkers, chkPlural, chkPartial) {
  // Create a regular expression to match the substring. 
	let escapedSubstring = escapeRegExp(substring);
	let regex;
	let fullStr = "";
	//|\\s" + escapedSubstring + "\\s|^\s*" + escapedSubstring + "\\s*$
	
	if (chkPlural == true)
	{
		escapedSubstring = escapeRegExp(substring+"s");
	}
	
	//escapedSubstring = "\\b" + escapedSubstring + "\\b(?!-)";
	escapedSubstringPartial = escapedSubstring;
	
	if (chkPartial == false)
	{
        //escapedSubstring = "(?<!" + splChars + ")" + escapedSubstring +"(?![" + splChars + "])";
		//escapedSubstring = "\\b(?<!" + splChars + ")" + escapedSubstring +"\\b(?![" + splChars + "])";
		// escapedSubstring = "\\b(?<!\\S)" + escapedSubstring +"\\b(?![" + splChars + "])";
        escapedSubstring = escapeString (escapeSubstring);
	}	
	
	
	if (caseSense == true)
	{
		   regex = new RegExp(escapedSubstring, "g");
	}
	else
	{
		  regex = new RegExp(escapedSubstring, "gi");
	}
  
  let hasReplaced = false;
  // Loop through the matches of the regex
  
  
  fullStr =  fullString.replace(regex, function (match, index) {
	  
	  
	  var found=false;
	  for (l=0; l< arrTags.length; l++)
	  {
		  
	  	  if (isEnclosedInTag(fullString, substring, index, arrTags[l]))
		  {
			  // Return the original match without replacing
			   found=true;
			   break;
			 
  	      } else {
			  // nothing 
  	      }
		  
		 
	  }
	  
	  if (found==true)
	  {
	  	 return match;
	  }
	  else
	  {
	    if (!hasReplaced) {
	         hasReplaced = true; // Set flag to true after first replacement
	         return replaceString;
	       }
		  return match;
	  }
	  
	} );
	
	return fullStr;
}
