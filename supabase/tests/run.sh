#!/bin/bash
# Applies every migration to a throwaway local Postgres database and checks who can do what (cms.test.sql).
# Usage: PGPORT=54329 supabase/tests/run.sh   Local only: it drops and recreates the database lubb_test.
set -euo pipefail
cd "$(dirname "$0")"
export PGHOST=127.0.0.1 PGPORT="${PGPORT:-5432}" PGUSER="${PGUSER:-postgres}"
P=("${PSQL:-psql}" -v ON_ERROR_STOP=1 -q)
"${P[@]}" -d postgres -c 'drop database if exists lubb_test with (force)' -c 'create database lubb_test'
"${P[@]}" -d lubb_test -f supabase-stub.sql
for f in ../migrations/*.sql; do "${P[@]}" -d lubb_test -f "$f"; done
"${P[@]}" -d lubb_test -f cms.test.sql
