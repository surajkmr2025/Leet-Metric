document.addEventListener("DOMContentLoaded", function(){
    const searchButton = document.getElementById("search-btn");
    const usernameInput = document.getElementById("user-input");
    const statsContainer = document.querySelector('.stats-container');
    const easyProgressCircle = document.querySelector(".easy-progress");
    const mediumProgressCircle = document.querySelector(".medium-progress");
    const hardProgressCircle = document.querySelector(".hard-progress");
    const easyLabel = document.getElementById("easy-label");
    const mediumLabel = document.getElementById("medium-label");
    const hardLabel = document.getElementById("hard-label");
    const cardStatsContainer = document.querySelector(".stats-card");

    // return true or false based on a regex
    function validateUsername(username){
        const trimmed = username.trim();
        if(username.trim() === ""){
            alert("Username should not be empty");
            return false;
        }
        const regex = /^[_a-zA-Z0-9]{1,30}$/;
        const isMatching = regex.test(username);
        if(!isMatching){
            alert("Invalid username (1-30 characters, letters, numbers, - or _");
            return false;
        }
        return true;
    }

    async function fetchUserDetails(username){
    try{
            searchButton.textContent = "Searching...";
            searchButton.disabled = true;
            cardStatsContainer.innerHTML = '';

            const existingError = document.querySelector('.error-message');
            if(existingError){
                existingError.remove();
            }

            const response = await fetch(`https://leetcode-api-faisalshohag.vercel.app/${username}`);

            if(!response.ok){
                if (username.includes('_')) {
                    const altResponse = await fetch(`https://leetcode-api.cyclic.app/${encodeURIComponent(username)}`);
                if (!altResponse.ok) throw new Error("User not found");
                const parsedData = await altResponse.json();
                displayUserData(parsedData);
                return;
            }
                throw new Error("User not found or server error");
            }
            const parsedData = await response.json();
            console.log("API response: ", parsedData);

            if(!parsedData || !parsedData.matchedUserStats){
                throw new Error("Invalid data format from API");
            }
            displayUserData(parsedData);
            // easyLabel.textContent = parsedData.easySolved;
            // mediumLabel.textContent = parsedData.mediumSolved;
            // hardLabel.textContent = parsedData.hardSolved;

            // cardStatsContainer.innerHTML = `
            //     <p><strong>Total Solved:</strong> ${parsedData.totalSolved}</p> 
            //     <p><strong>Ranking:</strong> ${parsedData.ranking} </p>`;
        }

        
        catch(error){
            const errorElement = document.createElement('div');
            errorElement.className = 'error-message';
            errorElement.textContent = error.message;
            statsContainer.appendChild(errorElement);
            console.error("Error:", error);
            // statsContainer.innerHTML = `<p style="color:red;">${error.message}</p>`
        }
        finally{
            searchButton.textContent = 'Search';
            searchButton.disabled = false;
        }
    }

    function updateProgress(solved, total, label, circle){
        const progressDegree = Math.min((solved/total) * 100, 100);
        circle.style.setProperty("--progress-degree", `${progressDegree}%`);
        label.textContent = `${solved}/${total}`;
    }

    function displayUserData(parsedData ){
        updateProgress(
            parsedData.easySolved,
            parsedData.totalEasy, 
            easyLabel, 
            easyProgressCircle
        );
        updateProgress(
            parsedData.mediumSolved,
            parsedData.totalMedium,
            mediumLabel,
            mediumProgressCircle
            );
        updateProgress(
            parsedData.hardSolved,
            parsedData.totalHard,
            hardLabel,
            hardProgressCircle
        );

        // const cardData = [
        //    { label: "Overall Submisstions", values: parsedData.totalSubmissions[0].submissions},
        //    { label: "Overall EasySubmisstions", values: parsedData.totalSubmissions[1].submissions},
        //    { label: "Overall MediumSubmisstions", values: parsedData.totalSubmissions[2].submissions},
        //    { label: "Overall HardSubmisstions", values: parsedData.totalSubmissions[3].submissions},
        // ];

        const statsHTML = `
            <div class= "card">
                <h3>Total Solved</h3>
                <p>${parsedData.totalSolved}</p>
            </div>
            <div class="card">
                <h3>Ranking</h3>
                <p>${parsedData.ranking.toLocaleString()}</p>
            </div>

            <div class="card">
                <h3>Acceptance</h3>
                <p>${Math.round(
                    (parsedData.matchedUserStats.acSubmissionNum[0].count / 
                        parsedData.matchedUserStats.totalSubmissionNum[0].count) * 100
                )}%</p>
            </div>
            <div class="card">
                <h3>Contribution</h3>
                <p>${parsedData.contributionPoint}</p>
            </div>
        `;
            cardStatsContainer.innerHTML = statsHTML;
        // cardStatsContainer.innerHTML += cardData.map(data => {
        //         return `
        //             <div class = "card">
        //                 <h3>${data.label}</h3>
        //                 <p>#${data.values}</p>
        //             </div>
        //         `;
        // }).join('');
    }
    searchButton.addEventListener('click', function(){
        const username = usernameInput.value.trim();
        // console.log("Logging username: ", username);
        if(validateUsername(username)){
            fetchUserDetails(username);
        }
    });
    usernameInput.addEventListener("keypress", function(e){
        if(e.key == "Enter"){
            searchButton.click();
        }
    });
});

 