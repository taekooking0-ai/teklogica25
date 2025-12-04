angular.module('teklogicaApp', [])
.controller('MainCtrl', function($scope) {
    $scope.selectedDay = null;

    $scope.selectDay = function(day) {
        $scope.selectedDay = day;
        setTimeout(() => {
            window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
        }, 100);
    };

    $scope.currentEvents = function() {
        return $scope.selectedDay === 1 ? $scope.day1Events : $scope.day2Events;
    };

    $scope.day1Events = [
        { name: "StatDrift (Statistics Poster)", time: "10:00 AM - 11:00 AM", venue: "Room no. 307", rules: "..." },
        { name: "MathQuark (Mathematics Poster)", time: "10:00 AM - 11:00 AM", venue: "Room no. 305", rules: "..." },
        { name: "MathIQX (Mathematics Poster)", time: "1:00 PM - 2:00 PM", venue: "Room no. 304", rules: "..." },
        { name: "TagTornado (HTML Coding)", time: "11:30 AM - 12:30 PM", venue: "Room no. 306", rules: "..." },
        { name: "VoltVision (Electronics Project and Poster)", time: "11:00 AM - 12:00 PM", venue: "Room no. 312", rules: "..." },
    ];

    $scope.day2Events = [
        { name: "Tech Talent Showcase (CS Project)", time: "10:00 AM - 11:30 AM", venue: "Room no. 305", rules: "..." },
        { name: "BugSmash Battle (Debugging)", time: "11:30 AM - 12:30 PM", venue: "Room no. 304", rules: "..." },
        { name: "3-Minute Code Clash (3 Minutes Programming)", time: "12:30 PM - 1:00 PM", venue: "Room no. 306", rules: "..." },
        { name: "CodeHunter's Chase", time: "2:00 PM", venue: "3rd Floor", rules: "..." },
        { name: "PromptCraft Challenge", time: "1:00 PM - 2:00 PM", venue: "Room no. 306", rules: "..." },
    ];
})