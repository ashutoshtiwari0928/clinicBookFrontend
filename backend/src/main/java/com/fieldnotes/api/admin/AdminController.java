package com.fieldnotes.api.admin;

import com.fieldnotes.api.user.Role;
import com.fieldnotes.api.user.User;
import com.fieldnotes.api.user.UserRepository;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin/users")
public class AdminController {
    private final UserRepository users;
    private final PasswordEncoder passwordEncoder;

    public AdminController(UserRepository users, PasswordEncoder passwordEncoder) {
        this.users = users;
        this.passwordEncoder = passwordEncoder;
    }

    @GetMapping
    public List<UserView> users() {
        return users.findAll().stream().map(user -> new UserView(user.getId(), user.getName(), user.getEmail(), user.getRole())).toList();
    }

    @PostMapping("/admins")
    @ResponseStatus(HttpStatus.CREATED)
    public UserView createAdmin(@Valid @RequestBody CreateAdminRequest request) {
        String email = request.email().trim().toLowerCase(java.util.Locale.ROOT);
        if (users.existsByEmail(email)) throw new IllegalArgumentException("An account with this email already exists");
        User user = users.save(new User(request.name().trim(), email, passwordEncoder.encode(request.password()), Role.ADMIN));
        return new UserView(user.getId(), user.getName(), user.getEmail(), user.getRole());
    }

    public record CreateAdminRequest(@NotBlank @Size(max = 100) String name,
                                     @NotBlank @Email @Size(max = 254) String email,
                                     @NotBlank @Size(min = 8, max = 72) String password) {}
    public record UserView(Long id, String name, String email, Role role) {}
}
