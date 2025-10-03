CREATE DATABASE agranel;
USE agranel;

CREATE TABLE agranel.funcionario (
  idFuncionario int(11) NOT NULL AUTO_INCREMENT,
  nomeFuncionario varchar(90) NOT NULL,
  usernameFuncionario varchar(30) NOT NULL,
  passwordFuncionario varchar(90) NOT NULL,
  PRIMARY KEY (idFuncionario)
);

CREATE TABLE agranel.mensagem (
  idMensagem int(11) NOT NULL AUTO_INCREMENT,
  nomeCliente varchar(90) NOT NULL,
  emailCliente varchar(90) NOT NULL,
  telefoneCliente varchar(13) NOT NULL,
  mensagem text NOT NULL,
  PRIMARY KEY (idMensagem)
);

CREATE TABLE agranel.marcaErva (
  idMarca int(11) NOT NULL AUTO_INCREMENT,
  nomeMarca varchar(90) NOT NULL,
  PRIMARY KEY (idMarca)
);

CREATE TABLE agranel.erva (
  idErva int(11) NOT NULL AUTO_INCREMENT,
  nomeErva varchar(90) NOT NULL,
  valorErva decimal(5,2) NOT NULL,
  idMarca int(11),
  PRIMARY KEY (idErva),
  FOREIGN KEY (idMarca) REFERENCES marcaErva(idMarca)
);

INSERT INTO agranel.marcaErva (idMarca, nomeMarca) VALUES (1, "Trot''s");

INSERT INTO agranel.erva (idErva, nomeErva, valorErva, idMarca) VALUES (1, "Pura Folha", 23.90, 1);



