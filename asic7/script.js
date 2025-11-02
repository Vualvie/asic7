$(document).ready(function () {
    console.log("jQuery is ready!");

    // ===== PART 1 =====
    $('#changeText').click(function () {
        $('#textExample').text("Text changed!");
        $('#textExample').css({ "color": "green", "font-weight": "bold" });
    });
    // ===== PART 2 =====
    $('#hideBtn').click(function () {
        if ($('#para').is(':visible')) {
            $('#para').hide('slow');
        } else {
            $('#para').toggle('slow');
        }
    });

    $('#showBtn').click(function () {
        if (!$('#para').is(':visible')) {
            $('#para').show('slow');
        } else {
            $('#para').toggle('slow');
        }
    });

    $('#fadeInBtn').click(function () {
        $('#ghostImg')
            .css('visibility', 'visible')
            .fadeTo('slow', 1);
    });

    $('#fadeOutBtn').click(function () {
        $('#ghostImg').fadeTo('slow', 0, function () {
            $(this).css('visibility', 'hidden');
        });
    });

    
    $('#slideUpBtn').click(function () {
        $('#panel').slideUp('slow');
    });

    $('#slideDownBtn').click(function () {
        $('#panel').slideDown('slow');
    });

    // ===== PART 3 =====
    $('#addItem').click(function () {
        $('#itemList').append('<li>New Item</li>');
    });

    $('#removeItem').click(function () {
        $('#itemList li:last').remove();
    });

    $('#changeImg').click(function () {
        $('#turtleImg').attr('src', 'img/turtles_ninja.jpg');
    });

    $('#changeLink').click(function () {
        $('#turtleLink').attr('href', 'https://tmnt.fandom.com');
    });

    $('#nameInput, #emailInput').on('keyup', function () {
        let name = $('#nameInput').val();
        let email = $('#emailInput').val();
        $('#liveOutput').text(`Name: ${name}, Email: ${email}`);
    });

    // ===== PART 4 =====
    $('#animateBox').click(function () {
        const box = $('#box');

       
        const distance = 300;

        box.animate({ left: `+=${distance}px` }, 600)     
            .animate({ top: `+=${distance}px` }, 600)     
            .animate({ left: `-=${distance}px` }, 600)     
            .animate({ top: `-=${distance}px` }, 600)    
            .animate({ borderRadius: '50%' }, 400)         
            .animate({ borderRadius: '10px' }, 400);       
    });

    // ===== PART 5 =====
    $('.thumb').click(function () {
        let newSrc = $(this).attr('src');
        $('#mainImage').fadeOut(300, function () {
            $(this).attr('src', newSrc).fadeIn(300);
        });
    });
});
