$(document).ready(function () {

    let tickets =
        JSON.parse(localStorage.getItem("tickets")) || [];

    loadTickets();

    // ADMIN LOGIN

    $("#toggleView").click(function () {

        $("#loginPopup").css("display", "flex");

    });

    $("#loginBtn").click(function () {

        let password =
            $("#adminPassword").val();

        if (password === "admin123") {

            $("#loginPopup").hide();

            $("#staff-view").hide();

            $("#admin-view").show();

        }

        else {

            $("#loginMessage").html(
                "❌ Incorrect Password"
            );

        }

    });

    // LOGOUT

    $("#logoutBtn").click(function () {

        $("#admin-view").hide();

        $("#staff-view").show();

    });

    // SUBMIT TICKET

    $("#submitTicket").click(function () {

        let name =
            $("#name").val();

        let email =
            $("#email").val();

        let department =
            $("#department").val();

        let category =
            $("#category").val();

        let urgency =
            $("input[name='urgency']:checked").val();

        let description =
            $("#description").val();

        let status =
            $("#status").val();

        if (
            name === "" ||
            email === "" ||
            department === "" ||
            category === "" ||
            !urgency ||
            description === ""
        ) {

            $("#confirmation").html(
                "❌ Please Fill All Fields"
            );

            return;

        }

        let ticket = {

            id: Date.now(),

            name: name,

            email: email,

            department: department,

            category: category,

            urgency: urgency,

            description: description,

            status: status

        };

        tickets.push(ticket);

        localStorage.setItem(
            "tickets",
            JSON.stringify(tickets)
        );

        loadTickets();

        $("#confirmation").html(
            "✅ Ticket Submitted Successfully!"
        );

    });

    // LOAD TABLE

    function loadTickets() {

        let rows = "";

        tickets.forEach(function (ticket) {

            rows += `

            <tr>

                <td>${ticket.id}</td>
                <td>${ticket.name}</td>
                <td>${ticket.department}</td>
                <td>${ticket.category}</td>
                <td>${ticket.urgency}</td>
                <td>${ticket.status}</td>

            </tr>

            `;

        });

        $("#ticketTable").html(rows);

    }

    // RESET

    $("#resetForm").click(function () {

        $("#name").val("");

        $("#email").val("");

        $("#department").prop(
            "selectedIndex",
            0
        );

        $("#category").prop(
            "selectedIndex",
            0
        );

        $("#description").val("");

        $("#status").prop(
            "selectedIndex",
            0
        );

        $("input[name='urgency']").prop(
            "checked",
            false
        );

        $("#confirmation").html(
            "⚠ Form Reset Successfully!"
        );

    });

    // SEARCH

    $("#searchBox").on("keyup", function () {

        let value =
            $(this).val().toLowerCase();

        $("#ticketTable tr").filter(function () {

            $(this).toggle(

                $(this)
                .text()
                .toLowerCase()
                .indexOf(value) > -1

            );

        });

    });

    // TRACK

    $("#trackBtn").click(function () {

        alert(
            "📌 Total Tickets: " +
            tickets.length
        );

    });

    // EXPORT

    $("#exportBtn").click(function () {

        let data =
            JSON.stringify(tickets, null, 2);

        let blob =
            new Blob(
                [data],
                { type: "application/json" }
            );

        let url =
            URL.createObjectURL(blob);

        let a =
            document.createElement("a");

        a.href = url;

        a.download = "tickets-report.json";

        a.click();

    });

    // DELETE ALL

    $("#clearStorage").click(function () {

        let confirmDelete =
            confirm(
                "Delete all tickets?"
            );

        if (confirmDelete) {

            localStorage.removeItem("tickets");

            tickets = [];

            loadTickets();

            $("#confirmation").html(
                "🗑 All Tickets Deleted"
            );

        }

    });

});