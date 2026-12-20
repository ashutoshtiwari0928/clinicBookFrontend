package com.fieldnotes.api.blog;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.time.Instant;

public final class BlogDtos {
    private BlogDtos() {}

    public record BlogRequest(
            @NotBlank @Size(max = 180) String title,
            @NotBlank @Size(max = 500) String excerpt,
            @NotBlank String body,
            @NotBlank @Size(max = 80) String category,
            @Size(max = 500) String coverImage,
            BlogStatus status
    ) {}

    public record OwnerResponse(Long id, String name) {}

    public record BlogResponse(Long id, String title, String slug, String excerpt, String body,
                               String category, String coverImage, BlogStatus status,
                               OwnerResponse owner, Instant createdAt, Instant updatedAt, Instant publishedAt) {}
}
