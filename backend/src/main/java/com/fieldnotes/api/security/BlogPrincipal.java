package com.fieldnotes.api.security;

import com.fieldnotes.api.user.Role;

public record BlogPrincipal(Long id, String name, String email, Role role) {}
